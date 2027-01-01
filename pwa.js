'use strict';
let installPrompt=null;
function installUI(){const b=document.querySelector('#install-app');if(b)b.hidden=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;installUI();});
window.addEventListener('appinstalled',()=>{installPrompt=null;installUI();});
document.addEventListener('click',async e=>{if(!e.target.closest('#install-app'))return;if(installPrompt){const p=installPrompt;installPrompt=null;await p.prompt();await p.userChoice;installUI();}else alert('No Chrome, abra o menu ⋮ e escolha Instalar aplicativo ou Adicionar à tela inicial. No iPhone, use Safari > Compartilhar > Adicionar à Tela de Início.');});
new MutationObserver(installUI).observe(document.querySelector('#main'),{childList:true});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.warn));
