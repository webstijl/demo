/* WEBSTIJL: verlopen demo's. Pagina blijft verborgen; enkel het beheerderswachtwoord opent hem, bij elke paginaopening opnieuw. */
(function(){
var ADMIN='b6399048e8c4e07202f141a17b403aa50984aacf43a9985e7c41f2dbb918fa71';
var DEMOS=['cleanatoffice','clemys','markussen','markussen-2','murami'];
var slug=(location.pathname.split('/').filter(Boolean)[0]||'').toLowerCase();
if(DEMOS.indexOf(slug)<0) return;
/* Tijdelijk open zonder wachtwoord tot deze datum; daarna gaat het slot vanzelf terug dicht. */
var OPEN_TOT={'murami':'2027-01-04T11:00:00+01:00'};
if(OPEN_TOT[slug]&&new Date()<new Date(OPEN_TOT[slug])) return;
var WA='https://wa.me/32487640387?text='+encodeURIComponent('Hallo Koen, ik wil graag de demo van mijn nieuwe website nog eens bekijken.');
var css=document.createElement('style');
css.textContent='html.wst-lock body>*:not(#wst-gate){display:none!important}html.wst-lock,html.wst-lock body{overflow:hidden!important;background:#0f1012!important}'+
'#wst-gate,#wst-gate *{box-sizing:border-box}#wst-gate a,#wst-gate div,#wst-gate p,#wst-gate h1,#wst-gate form,#wst-gate details{position:static!important;transform:none!important;float:none!important;inset:auto!important;width:auto;height:auto;margin-left:0;margin-right:0}'+
'#wst-gate{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(ellipse at 30% 0%,#2a2c31,#0f1012 70%);font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}'+
'#wst-gate .wst-k{width:100%!important;max-width:420px;background:#17181b;border:1px solid #2c2e33;border-radius:16px;padding:36px 30px 26px;box-shadow:0 40px 80px -30px rgba(0,0,0,.8);color:#e9e9ea;text-align:center}'+
'#wst-gate .wst-ic{width:56px;height:56px;margin:0 auto 16px;border-radius:50%;background:rgba(245,167,0,.12);color:#F5A700;display:grid;place-items:center}'+
'#wst-gate .wst-t{font-size:.75rem;letter-spacing:.18em;text-transform:uppercase;color:#F5A700;font-weight:700}'+
'#wst-gate h1{font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:1.6rem;line-height:1.2;margin:10px 0 10px;color:#fff;font-weight:700;letter-spacing:-.01em}'+
'#wst-gate p{margin:0 0 24px;color:#a3a5ab;font-size:.98rem;line-height:1.55}'+
'#wst-gate .wst-wa{display:flex!important;width:100%!important;border:0;box-shadow:none;align-items:center;justify-content:center;gap:10px;width:100%;box-sizing:border-box;padding:15px;border-radius:10px;background:#25D366;color:#0b2716;font-weight:700;font-size:1rem;text-decoration:none;transition:.2s}'+
'#wst-gate .wst-wa:hover{background:#1fbd5a}'+
'#wst-gate .wst-nr{display:block!important;background:none!important;border:0!important;padding:0!important;box-shadow:none!important;width:auto!important;margin-top:10px;color:#a3a5ab;font-size:.9rem;text-decoration:none}'+
'#wst-gate details{margin-top:26px;border-top:1px solid #2c2e33;padding-top:16px}'+
'#wst-gate summary{cursor:pointer;color:#6f7177;font-size:.8rem;list-style:none}#wst-gate summary::-webkit-details-marker{display:none}'+
'#wst-gate form{display:flex;gap:8px;margin-top:12px}'+
'#wst-gate input{flex:1;min-width:0;box-sizing:border-box;padding:11px 13px;border-radius:9px;border:1px solid #34363c;background:#0f1012;color:#fff;font-size:16px;outline:none}#wst-gate input:focus{border-color:#F5A700}'+
'#wst-gate button{padding:11px 16px;border:0;border-radius:9px;background:#F5A700;color:#111;font-weight:700;cursor:pointer}'+
'#wst-gate .wst-fout{color:#ff6b6b;font-size:.82rem;margin-top:8px;min-height:1em}'+
'#wst-gate .wst-by{margin-top:18px;font-size:.75rem;color:#6f7177}#wst-gate .wst-by a{color:#a3a5ab;text-decoration:none}';
document.head.appendChild(css);
document.documentElement.classList.add('wst-lock');
function sha(s){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')})}
function toon(){
 var g=document.createElement('div');g.id='wst-gate';
 g.innerHTML='<div class="wst-k"><div class="wst-ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div>'+
 '<div class="wst-t">Demo verlopen</div><h1>Deze demowebsite is niet meer beschikbaar</h1>'+
 '<p>De voorbeeldversie van je nieuwe website staat niet langer online. Wil je hem nog eens bekijken of er verder mee gaan? Neem contact op met Koen.</p>'+
 '<a class="wst-wa" href="'+WA+'" target="_blank" rel="noopener"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.4.2.5.3.1.2.1.7-.1 1.3z"/></svg>Stuur Koen een WhatsApp</a>'+
 '<a class="wst-nr" href="tel:+32487640387">of bel +32 487 64 03 87</a>'+
 '<details><summary>Beheerder</summary><form><input type="password" placeholder="Wachtwoord" autocomplete="current-password"><button type="submit">Open</button></form><div class="wst-fout"></div></details>'+
 '<div class="wst-by"><a href="https://webstijl.be/" target="_blank" rel="noopener">WEBSTIJL</a></div></div>';
 document.body.appendChild(g);
 var f=g.querySelector('form'),inp=g.querySelector('input'),fout=g.querySelector('.wst-fout');
 f.addEventListener('submit',function(e){e.preventDefault();sha('wst:'+inp.value).then(function(h){
  if(h===ADMIN){g.remove();document.documentElement.classList.remove('wst-lock')}else{fout.textContent='Fout wachtwoord.';inp.value='';inp.focus()}})});
}
if(document.body)toon();else document.addEventListener('DOMContentLoaded',toon);
})();
