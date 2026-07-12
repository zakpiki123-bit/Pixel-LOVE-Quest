const config={type:Phaser.AUTO,width:960,height:540,backgroundColor:'#78c850',physics:{default:'arcade'},scene:{create,update}};
let game=new Phaser.Game(config),player,cursors,hearts,txt,score=0;
function create(){
player=this.add.rectangle(80,80,24,24,0xff66aa);
this.physics.add.existing(player);
player.body.setCollideWorldBounds(true);
hearts=this.physics.add.group();
for(let i=0;i<10;i++){
 let t=this.add.text(80+Math.random()*760,60+Math.random()*420,'❤️',{fontSize:'24px'});
 this.physics.add.existing(t,true); hearts.add(t);
}
txt=this.add.text(10,500,'Serca: 0/10',{fontSize:'24px',color:'#fff'});
cursors=this.input.keyboard.createCursorKeys();
this.physics.add.overlap(player,hearts,(_,h)=>{h.destroy();score++;txt.setText('Serca: '+score+'/10');if(score===10){document.getElementById('overlay').innerHTML='<h1>❤️ Paulina (Kotek)</h1><p>Czy zostaniesz moją dziewczyną? ❤️</p>';}})
}
function update(){
const s=180;player.body.setVelocity(0);
if(cursors.left.isDown)player.body.setVelocityX(-s);
if(cursors.right.isDown)player.body.setVelocityX(s);
if(cursors.up.isDown)player.body.setVelocityY(-s);
if(cursors.down.isDown)player.body.setVelocityY(s);
}
