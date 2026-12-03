import { Elysia } from 'elysia'
import { depthcharts } from './modules/depthcharts'
import { dfsslatesbydate } from './modules/dfsslatesbydate'
import { injuredplayers } from './modules/injuredplayers'
import { playergameprojectionstatsbydate } from './modules/playergameprojectionstatsbydate'
import { playergameprojectionstatsbyplayer } from './modules/playergameprojectionstatsbyplayer'
import { playerseasonprojectionstats } from './modules/playerseasonprojectionstats'
import { playerseasonprojectionstatsbyplayer } from './modules/playerseasonprojectionstatsbyplayer'
import { playerseasonprojectionstatsbyteam } from './modules/playerseasonprojectionstatsbyteam'
import { startinglineupsbydate } from './modules/startinglineupsbydate'

export const app = new Elysia()
  .use(depthcharts)
  .use(dfsslatesbydate)
  .use(injuredplayers)
  .use(playergameprojectionstatsbydate)
  .use(playergameprojectionstatsbyplayer)
  .use(playerseasonprojectionstats)
  .use(playerseasonprojectionstatsbyplayer)
  .use(playerseasonprojectionstatsbyteam)
  .use(startinglineupsbydate)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
