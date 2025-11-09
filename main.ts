controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . 4 4 . . . . . 
        . . . . 5 4 4 4 4 4 4 . . . . . 
        . 5 5 5 5 4 4 4 4 4 4 . . . . . 
        . 5 5 5 4 4 4 4 4 4 4 . . . . . 
        . 5 5 5 5 4 4 4 4 4 . . . . . . 
        . . . . 5 4 4 . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, mySprite, 100, 0)
    music.play(music.createSoundEffect(WaveShape.Sine, 5000, 0, 255, 0, 100, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.disintegrate, 500)
})
let emptyskip: Sprite = null
let projectile: Sprite = null
let mySprite: Sprite = null
effects.blizzard.startScreenEffect()
mySprite = sprites.create(img`
    . . . . . 2 2 2 2 . . . . . . . 
    . . . . . 2 5 2 5 . . . . . . . 
    . . . . . 2 2 2 2 . . . . . . . 
    . . . . . 2 5 2 2 . . . . . . . 
    5 . . . . 2 2 5 2 . . . . . . . 
    5 5 5 . . 2 2 2 2 . . . . . . . 
    2 2 5 5 5 5 2 2 2 2 5 2 2 2 2 2 
    2 5 f 2 1 1 1 1 1 2 2 2 f f f 2 
    2 2 f 2 1 2 8 4 1 5 2 2 2 2 f 2 
    5 2 f 2 1 2 8 4 1 2 2 2 f f f 2 
    2 2 f 2 1 2 8 4 1 2 2 2 2 2 f 2 
    5 2 f 2 1 1 1 1 1 5 2 2 f f f 2 
    2 2 5 5 5 2 2 2 2 2 2 2 2 2 2 2 
    2 5 5 . . 2 5 2 5 2 . . . . . . 
    5 5 . . . 2 5 5 2 2 . . . . . . 
    5 . . . . 2 2 2 5 2 . . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
mySprite.setStayInScreen(true)
game.onUpdateInterval(2000, function () {
    emptyskip = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . 2 2 2 2 2 2 2 
        . . . . . 2 . . 2 2 c c c c c c 
        . . . . . . 2 2 2 c c 2 2 2 2 c 
        . . . . . . 2 c c c c 2 2 2 2 c 
        . . . . . . 2 2 2 c c 2 2 2 2 c 
        . . . . . 2 . . 2 2 c c c c c c 
        . . . . . . . . . . 2 2 2 2 2 2 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Player)
    emptyskip.x = scene.screenWidth()
    emptyskip.vx = -20
    emptyskip.y = randint(10, scene.screenHeight())
})
