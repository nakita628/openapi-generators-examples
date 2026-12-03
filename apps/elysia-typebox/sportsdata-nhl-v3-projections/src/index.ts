import { Elysia } from 'elysia'
import { dfsslatesbydate } from './modules/dfsslatesbydate'
import { injuredplayers } from './modules/injuredplayers'
import { playergameprojectionstatsbydate } from './modules/playergameprojectionstatsbydate'
import { playergameprojectionstatsbyplayer } from './modules/playergameprojectionstatsbyplayer'
import { startinggoaltendersbydate } from './modules/startinggoaltendersbydate'

export const app = new Elysia()
  .use(dfsslatesbydate)
  .use(injuredplayers)
  .use(playergameprojectionstatsbydate)
  .use(playergameprojectionstatsbyplayer)
  .use(startinggoaltendersbydate)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
