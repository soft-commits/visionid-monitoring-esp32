const CACHE_NAME = 'identificador-iot-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// Instalación: Guarda la interfaz
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

// Activación: Limpia versiones viejas
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME ? caches.delete(k) : null)))
  );
});

// Fetch: Lógica inteligente
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  
  // Si es IP local (ESP32), ignora caché y ve directo
  if (url.hostname.startsWith('10.') || url.hostname.startsWith('192.168') || url.hostname === 'localhost') {
    return fetch(e.request);
  }

  // Si es la app (HTML/JS), usa caché primero
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
