// Passada Coleta: guarda o aplicativo no celular para abrir sem internet.
// Troque a VERSAO a cada mudanca para o celular pegar a nova.
const VERSAO = 'coleta-2';
const ARQUIVOS = ['./', './index.html', './manifest.webmanifest', './icone_180.png', './icone_192.png', './icone_512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))); self.clients.claim(); });
// rede primeiro (pega a versao nova quando ha sinal); sem rede, o guardado
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSAO).then(k => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
