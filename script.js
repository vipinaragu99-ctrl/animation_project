window.onload = function(){
  document.getElementById("text").style.opacity = 1;
  document.getElementById("zoomtext").classList.add("show");
  document.getElementById("movingtext").style.right = "0";
  document.getElementById("slidebox").style.right = "0";
  document.getElementById("slidebox1").style.left = "0";
};

function colorchange(btn){
  btn.parentElement.style.backgroundColor = "lightgreen";
}
