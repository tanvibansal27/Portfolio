
const cursor = document.getElementById('cursor');
const ring = document.getElementById('ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX; my=e.clientY;
  cursor.style.left=(mx-6)+'px';
  cursor.style.top=(my-6)+'px';
});
function animRing(){
  rx+=(mx-rx-20)*.12;
  ry+=(my-ry-20)*.12;
  if(document.getElementById('cursor-ring')){
    document.getElementById('cursor-ring').style.left=rx+'px';
    document.getElementById('cursor-ring').style.top=ry+'px';
  }
  requestAnimationFrame(animRing);
}
animRing();
document.querySelectorAll('a,button,.skill-tile,.project-item,.about-card,.edu-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cursor.style.transform='scale(2.5)'});
  el.addEventListener('mouseleave',()=>{cursor.style.transform='scale(1)'});
});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')});
},{threshold:.1});
document.querySelectorAll('.sr').forEach(el=>observer.observe(el));

const counter=document.getElementById('heroCounter');
let c=1;
setInterval(()=>{
  c=(c%9)+1;
  counter.textContent=String(c).padStart(2,'0');
},2800);
const text = `
class Tanvi {

   String role = "Developer";

   String focus = "Java + DSA";

   String goal = "Build Amazing Projects";

   public void grow(){
       learn();
       code();
       repeat();
   }
}
`;

let i = 0;

function type() {

   if(i < text.length){

      document.getElementById(
      "typing-code"
      ).textContent += text.charAt(i);

      i++;

      setTimeout(type,40);
   }
}

type();
