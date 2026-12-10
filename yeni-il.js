/* waytoeurope.az - Yeni il bəzəkləri
   Silmək üçün: bu skripti saytın kodundan götürmək kifayətdir. */
(function(){
var css = `
.logo{position:relative}
.r{padding-top:34px}
.r::after{content:"";position:absolute;left:0;right:0;top:0;height:15px;background:radial-gradient(circle at 11px 0,#fff 10px,transparent 11px) 0 0/22px 15px repeat-x;opacity:.95;pointer-events:none}
.hat{position:absolute;left:-7px;top:-12px;width:36px;height:28px;transform:rotate(-14deg);pointer-events:none}
.ny{background:linear-gradient(90deg,#b3122d,#0f7a55);color:#fff;padding:10px 0;font-size:15px}
.ny .w{display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;text-align:center}
.ny b{font-family:var(--d);font-size:18px}
.cd{display:flex;gap:8px}.cd span{background:rgba(255,255,255,.18);border-radius:8px;padding:2px 9px;font-weight:700;min-width:54px}.cd small{font-weight:500;opacity:.85;margin-left:3px}
.ny button{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.55);border-radius:999px;padding:4px 12px;font:inherit;font-size:13px;cursor:pointer}
#snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:12}
.tree{font-size:32px;letter-spacing:6px;margin-bottom:8px}
.gar{position:absolute;top:0;left:50%;transform:translateX(-50%);width:1600px;max-width:none;height:170px;z-index:2;overflow:visible;pointer-events:none}
.sw{transform-origin:0 0;animation:sw var(--t,4s) ease-in-out infinite alternate;animation-delay:var(--dl,0s)}
@keyframes sw{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
.lt{fill:none;stroke:currentColor;stroke-width:7;stroke-linecap:round;filter:drop-shadow(0 0 6px currentColor);animation:bl 1.8s ease-in-out infinite alternate}
@keyframes bl{from{opacity:.4}to{opacity:1}}
.gar .ob{filter:drop-shadow(0 7px 6px rgba(0,0,0,.35))}
.hero{padding-top:190px;padding-bottom:84px}
.drift{position:absolute;left:0;right:0;bottom:-1px;width:100%;height:38px;z-index:2;pointer-events:none}
@media (max-width:860px){.hero{padding-top:176px;padding-bottom:70px}}
@media (prefers-reduced-motion:reduce){.sw,.lt{animation:none}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

var q=function(s){return document.querySelector(s)};
var header=q("header"),logo=q(".logo"),hero=q(".hero"),footW=q("footer .w"),h1=q(".hero h1");

var hat='<svg class="hat" viewBox="0 0 34 26" aria-hidden="true"><path d="M3 22C6 8 16 2 28 5c-2 5-3 11-3 17z" fill="#e0263f"/><rect x="1" y="19" width="26" height="6" rx="3" fill="#fff"/><circle cx="29" cy="5" r="4" fill="#fff"/></svg>';
if(logo)logo.insertAdjacentHTML("beforeend",hat);

if(header)header.insertAdjacentHTML("afterend",'<div class="ny"><div class="w"><b id="nyt">🎄 Yeni ilə qədər:</b><div class="cd" id="cd"></div><button id="snowBtn" type="button">❄ Qarı söndür</button></div></div><canvas id="snow" aria-hidden="true"></canvas>');

var gar=`<svg class="gar" viewBox="-200 0 1600 170" aria-hidden="true">
<g fill="none" stroke-linecap="round">
<defs><path id="gp" d="M-220 4C-140 70 -80 80 -20 6C150 120 330 120 480 24C620 120 780 120 930 24C1040 100 1140 100 1220 12C1300 90 1380 90 1440 8"/></defs>
<use href="#gp" stroke="#0c4a2f" stroke-width="26"/>
<use href="#gp" stroke="#14703f" stroke-width="19"/>
<use href="#gp" stroke="#34b36e" stroke-width="24" stroke-dasharray="1.6 6.5"/>
<use href="#gp" stroke="#0a3f28" stroke-width="22" stroke-dasharray="1.2 9" stroke-dashoffset="3"/>
<use href="#gp" stroke="#e5303f" stroke-width="6.5" stroke-dasharray="0.1 62" stroke-dashoffset="12"/>
</g>
<use class="lt" href="#gp" style="color:#ff5a5a" stroke-dasharray="0.1 72" stroke-dashoffset="0"/>
<use class="lt" href="#gp" style="color:#ffd35a;animation-delay:.6s" stroke-dasharray="0.1 72" stroke-dashoffset="-24"/>
<use class="lt" href="#gp" style="color:#5ab0ff;animation-delay:1.2s" stroke-dasharray="0.1 72" stroke-dashoffset="-48"/>
<defs id="gd"></defs><g id="orns"></g>
</svg>
<svg class="drift" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40V24C90 10 170 12 260 24S430 36 540 22 720 6 840 20 1050 34 1200 16V40z" fill="#cfe0ff" opacity=".7"/><path d="M0 40V30C100 18 200 20 300 30S500 40 620 30 820 14 940 26 1110 36 1200 24V40z" fill="#fff"/></svg>`;
if(hero)hero.insertAdjacentHTML("afterbegin",gar);

if(footW)footW.insertAdjacentHTML("afterbegin",'<div class="tree" aria-hidden="true">🎄 ⛄ 🎁 ⛄ 🎄</div>');
if(h1&&h1.textContent.indexOf("🎄")<0)h1.textContent=h1.textContent+" 🎄";

/* asma oyuncaqlar */
var OR=[[-120,40,12,15,"#f5c518","#a8700a"],[108,70,12,15,"#f5c518","#a8700a"],[237,94,12,23,"#ff4b5c","#8e0f1f","s"],[362,78,12,17,"#5aa2ff","#14378a"],[588,78,14,0,"star"],[701,96,12,23,"#3ccf8e","#0b5e3a","s"],[816,78,12,16,"#f5c518","#a8700a","s"],[1086,80,12,21,"#ff4b5c","#8e0f1f"],[1330,66,12,15,"#5aa2ff","#14378a","s"]];
var d="",g="";
OR.forEach(function(o,i){var x=o[0],y=o[1],L=o[2],r=o[3],c=o[4],c2=o[5],t=o[6],h="";
h+='<line x1="0" y1="0" x2="0" y2="'+L+'" stroke="rgba(255,255,255,.65)" stroke-width="1.4"/>';
if(c==="star"){var p=[],k,a,qq;for(k=0;k<10;k++){a=(-90+36*k)*Math.PI/180;qq=(k%2?.42:1)*21;p.push((qq*Math.cos(a)).toFixed(1)+","+(qq*Math.sin(a)+L+23).toFixed(1))}
d+='<linearGradient id="g'+i+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#f5c518"/><stop offset="1" stop-color="#b9780a"/></linearGradient>';
h+='<polygon points="'+p.join(" ")+'" fill="url(#g'+i+')" stroke="#a8700a" stroke-width="1" stroke-linejoin="round"/><polygon points="0,'+(L+2)+' 5,'+(L+17)+' 0,'+(L+37)+' -5,'+(L+17)+'" fill="#fff" opacity=".4"/>'}
else{var cy=L+8+r;
d+='<radialGradient id="g'+i+'" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="'+c+'"/><stop offset="1" stop-color="'+c2+'"/></radialGradient>';
h+='<rect x="-5" y="'+L+'" width="10" height="9" rx="2" fill="#e8c14f" stroke="#a8700a" stroke-width=".8"/><circle cx="0" cy="'+cy+'" r="'+r+'" fill="url(#g'+i+')"/>';
if(t==="s")h+='<path d="M'+(-r*.93)+' '+(cy-r*.15)+'Q0 '+(cy+r*.45)+' '+(r*.93)+' '+(cy-r*.15)+'M'+(-r*.8)+' '+(cy+r*.35)+'Q0 '+(cy+r*.95)+' '+(r*.8)+' '+(cy+r*.35)+'" stroke="#fff" stroke-width="'+(r*.13)+'" fill="none" opacity=".85"/>';
h+='<ellipse cx="'+(-r*.38)+'" cy="'+(cy-r*.42)+'" rx="'+(r*.26)+'" ry="'+(r*.15)+'" transform="rotate(-35 '+(-r*.38)+' '+(cy-r*.42)+')" fill="#fff" opacity=".75"/>'}
g+='<g transform="translate('+x+' '+y+')"><g class="sw" style="--t:'+(3.4+i%4*.5)+'s;--dl:-'+(i*.7).toFixed(1)+'s"><g class="ob">'+h+'</g></g></g>'});
var gd=document.getElementById("gd"),orns=document.getElementById("orns");
if(gd)gd.innerHTML=d;if(orns)orns.innerHTML=g;

/* geriyə sayım */
var end=new Date("2027-01-01T00:00:00+04:00"),cd=document.getElementById("cd"),nyt=document.getElementById("nyt");
function tick(){var df=end-Date.now();if(df<=0){nyt.textContent="🎉 Yeni iliniz mübarək!";cd.innerHTML="";return}
var D=Math.floor(df/864e5),H=Math.floor(df%864e5/36e5),M=Math.floor(df%36e5/6e4),S=Math.floor(df%6e4/1e3);
cd.innerHTML="<span>"+D+"<small>gün</small></span><span>"+H+"<small>saat</small></span><span>"+M+"<small>dəq</small></span><span>"+S+"<small>san</small></span>"}
tick();setInterval(tick,1000);

/* qar */
var cv=document.getElementById("snow"),ctx=cv.getContext("2d"),fl=[],on=true,raf,i,
reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
function size(){cv.width=innerWidth;cv.height=innerHeight}size();addEventListener("resize",size);
for(i=0;i<80;i++)fl.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2.6+1,v:Math.random()*.8+.4,s:Math.random()*6});
function draw(){ctx.clearRect(0,0,cv.width,cv.height);ctx.fillStyle="rgba(255,255,255,.92)";
fl.forEach(function(f){ctx.globalAlpha=.4+Math.min(f.r,3.6)/6;f.y+=f.v;f.s+=.01;f.x+=Math.sin(f.s)*.4;if(f.y>cv.height){f.y=-5;f.x=Math.random()*cv.width}ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,7);ctx.fill()});raf=requestAnimationFrame(draw)}
var b=document.getElementById("snowBtn");
function start(){on=true;b.textContent="❄ Qarı söndür";draw()}
function stop(){on=false;b.textContent="❄ Qarı yandır";cancelAnimationFrame(raf);ctx.clearRect(0,0,cv.width,cv.height)}
b.onclick=function(){on?stop():start()};
reduce?stop():start();
})();
