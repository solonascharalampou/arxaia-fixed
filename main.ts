let base: Position = null
let palaceOrigin: Position = null
let tombOrigin: Position = null
let masksOrigin: Position = null
let palaceW = 0
let palaceL = 0
let wallH = 0
let doorX = 0
let backZ = 0
let tombW = 0
let tombL = 0
let tombH = 0
let tDoorX = 0
let centerX = 0
let centerZ = 0
/**
 * HELEN PROJECT WORLD BUILDER - ZERO-ERROR VERSION (Education MakeCode safe)
 * 
 * Run: type "build" in Minecraft chat
 */
player.onChat("build", function () {
    base = player.position()
    palaceOrigin = positions.add(
    base,
    pos(5, 0, 5)
    )
    tombOrigin = positions.add(
    base,
    pos(35, 0, 5)
    )
    masksOrigin = positions.add(
    base,
    pos(5, 0, 35)
    )
    // =========================
    // PALACE OF PROTEUS
    // =========================
    palaceW = 25
    palaceL = 25
    wallH = 8
    doorX = Math.idiv(palaceW, 2)
    backZ = palaceL - 4
    // Floor (safe)
    blocks.fill(
    SANDSTONE,
    palaceOrigin,
    positions.add(
    palaceOrigin,
    pos(palaceW - 1, 0, palaceL - 1)
    ),
    FillOperation.Replace
    )
    // Outer walls
    blocks.fill(
    SANDSTONE,
    positions.add(
    palaceOrigin,
    pos(0, 1, 0)
    ),
    positions.add(
    palaceOrigin,
    pos(palaceW - 1, wallH, 0)
    ),
    FillOperation.Replace
    )
    blocks.fill(
    SANDSTONE,
    positions.add(
    palaceOrigin,
    pos(0, 1, palaceL - 1)
    ),
    positions.add(
    palaceOrigin,
    pos(palaceW - 1, wallH, palaceL - 1)
    ),
    FillOperation.Replace
    )
    blocks.fill(
    SANDSTONE,
    positions.add(
    palaceOrigin,
    pos(0, 1, 0)
    ),
    positions.add(
    palaceOrigin,
    pos(0, wallH, palaceL - 1)
    ),
    FillOperation.Replace
    )
    blocks.fill(
    SANDSTONE,
    positions.add(
    palaceOrigin,
    pos(palaceW - 1, 1, 0)
    ),
    positions.add(
    palaceOrigin,
    pos(palaceW - 1, wallH, palaceL - 1)
    ),
    FillOperation.Replace
    )
    // Hollow inside
    blocks.fill(
    AIR,
    positions.add(
    palaceOrigin,
    pos(1, 1, 1)
    ),
    positions.add(
    palaceOrigin,
    pos(palaceW - 2, wallH - 1, palaceL - 2)
    ),
    FillOperation.Replace
    )
    // Doorway
    blocks.fill(
    AIR,
    positions.add(
    palaceOrigin,
    pos(doorX - 1, 1, 0)
    ),
    positions.add(
    palaceOrigin,
    pos(doorX + 1, 3, 0)
    ),
    FillOperation.Replace
    )
    function column(x: number, z: number) {
        blocks.fill(
            Block.Stone,
            positions.add(palaceOrigin, pos(x, 1, z)),
            positions.add(palaceOrigin, pos(x, wallH, z)),
            FillOperation.Replace
        )
    }
column(6, 3)
column(9, 3)
column(palaceW - 10, 3)
column(palaceW - 7, 3)
// Throne (gold)
    blocks.place(GOLD_BLOCK, positions.add(
    palaceOrigin,
    pos(doorX, 1, backZ)
    ))
    blocks.place(GOLD_BLOCK, positions.add(
    palaceOrigin,
    pos(doorX, 2, backZ)
    ))
    blocks.place(GOLD_BLOCK, positions.add(
    palaceOrigin,
    pos(doorX, 3, backZ)
    ))
    // Carpet
    blocks.fill(
    RED_WOOL,
    positions.add(
    palaceOrigin,
    pos(doorX - 1, 1, 2)
    ),
    positions.add(
    palaceOrigin,
    pos(doorX + 1, 1, backZ - 1)
    ),
    FillOperation.Replace
    )
    // Torches
    blocks.place(TORCH, positions.add(
    palaceOrigin,
    pos(3, 3, 3)
    ))
    blocks.place(TORCH, positions.add(
    palaceOrigin,
    pos(palaceW - 4, 3, 3)
    ))
    blocks.place(TORCH, positions.add(
    palaceOrigin,
    pos(3, 3, palaceL - 4)
    ))
    blocks.place(TORCH, positions.add(
    palaceOrigin,
    pos(palaceW - 4, 3, palaceL - 4)
    ))
    // =========================
    // TOMB OF PROTEUS
    // =========================
    tombW = 9
    tombL = 9
    tombH = 5
    tDoorX = Math.idiv(tombW, 2)
    centerX = Math.idiv(tombW, 2)
    centerZ = Math.idiv(tombL, 2)
    // Tomb floor
    blocks.fill(
    STONE_BRICKS,
    tombOrigin,
    positions.add(
    tombOrigin,
    pos(tombW - 1, 0, tombL - 1)
    ),
    FillOperation.Replace
    )
    // Tomb walls
    blocks.fill(
    STONE_BRICKS,
    positions.add(
    tombOrigin,
    pos(0, 1, 0)
    ),
    positions.add(
    tombOrigin,
    pos(tombW - 1, tombH, 0)
    ),
    FillOperation.Replace
    )
    blocks.fill(
    STONE_BRICKS,
    positions.add(
    tombOrigin,
    pos(0, 1, tombL - 1)
    ),
    positions.add(
    tombOrigin,
    pos(tombW - 1, tombH, tombL - 1)
    ),
    FillOperation.Replace
    )
    blocks.fill(
    STONE_BRICKS,
    positions.add(
    tombOrigin,
    pos(0, 1, 0)
    ),
    positions.add(
    tombOrigin,
    pos(0, tombH, tombL - 1)
    ),
    FillOperation.Replace
    )
    blocks.fill(
    STONE_BRICKS,
    positions.add(
    tombOrigin,
    pos(tombW - 1, 1, 0)
    ),
    positions.add(
    tombOrigin,
    pos(tombW - 1, tombH, tombL - 1)
    ),
    FillOperation.Replace
    )
    // Hollow inside
    blocks.fill(
    AIR,
    positions.add(
    tombOrigin,
    pos(1, 1, 1)
    ),
    positions.add(
    tombOrigin,
    pos(tombW - 2, tombH - 1, tombL - 2)
    ),
    FillOperation.Replace
    )
    // Entrance
    blocks.fill(
    AIR,
    positions.add(
    tombOrigin,
    pos(tDoorX, 1, 0)
    ),
    positions.add(
    tombOrigin,
    pos(tDoorX, 2, 0)
    ),
    FillOperation.Replace
    )
    // Coffin (safe: stone)
    blocks.fill(
    STONE,
    positions.add(
    tombOrigin,
    pos(centerX - 1, 1, centerZ - 1)
    ),
    positions.add(
    tombOrigin,
    pos(centerX + 1, 1, centerZ + 1)
    ),
    FillOperation.Replace
    )
    // Tomb torches
    blocks.place(TORCH, positions.add(
    tombOrigin,
    pos(1, 2, 1)
    ))
    blocks.place(TORCH, positions.add(
    tombOrigin,
    pos(tombW - 2, 2, tombL - 2)
    ))
    // =========================
    // MASKS / CHARACTERS AREA (STATUES)
    // =========================
    // Stage floor (safe: Block.Planks)
    blocks.fill(
    PLANKS_OAK,
    masksOrigin,
    positions.add(
    masksOrigin,
    pos(14, 0, 8)
    ),
    FillOperation.Replace
    )
    // Back wall
    blocks.fill(
    PLANKS_OAK,
    positions.add(
    masksOrigin,
    pos(0, 1, 8)
    ),
    positions.add(
    masksOrigin,
    pos(14, 4, 8)
    ),
    FillOperation.Replace
    )
    // Lights
    blocks.place(TORCH, positions.add(
    masksOrigin,
    pos(2, 3, 7)
    ))
    blocks.place(TORCH, positions.add(
    masksOrigin,
    pos(12, 3, 7)
    ))
    function statue(x: number, z: number, body: Block) {
        // base
        blocks.place(Block.Stone, positions.add(masksOrigin, pos(x, 1, z)))
        // body
        blocks.place(body, positions.add(masksOrigin, pos(x, 2, z)))
        // head
        blocks.place(Block.Wool, positions.add(masksOrigin, pos(x, 3, z)))
    }
statue(3, 4, Block.BlackWool)
statue(7, 4, Block.BrownWool)
statue(11, 4, Block.GrayWool)
// Name signs (you type text in-game)
    blocks.place(OAK_SIGN, positions.add(
    masksOrigin,
    pos(3, 1, 2)
    ))
    blocks.place(OAK_SIGN, positions.add(
    masksOrigin,
    pos(7, 1, 2)
    ))
    blocks.place(OAK_SIGN, positions.add(
    masksOrigin,
    pos(11, 1, 2)
    ))
    // Extra signs for places
    blocks.place(OAK_SIGN, positions.add(
    palaceOrigin,
    pos(doorX - 2, 1, -1)
    ))
    blocks.place(OAK_SIGN, positions.add(
    tombOrigin,
    pos(tDoorX - 1, 1, -1)
    ))
    blocks.place(OAK_SIGN, positions.add(
    masksOrigin,
    pos(0, 1, -1)
    ))
    player.say("✅ Έτοιμο! Παλάτι + Τάφος + Χώρος Μασκών. Πήαινε βάλε κείμενο στα signs μέσα στο game.")
})
