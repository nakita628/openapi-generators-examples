import { Elysia } from 'elysia'
import { dfsslatesbydate } from './modules/dfsslatesbydate'
import { injuredplayers } from './modules/injuredplayers'
import { playergameprojectionstatsbycompetition } from './modules/playergameprojectionstatsbycompetition'
import { playergameprojectionstatsbydate } from './modules/playergameprojectionstatsbydate'
import { playergameprojectionstatsbyplayer } from './modules/playergameprojectionstatsbyplayer'
import { upcomingdfsslatesbycompetition } from './modules/upcomingdfsslatesbycompetition'

export const app = new Elysia()
  .use(dfsslatesbydate)
  .use(injuredplayers)
  .use(playergameprojectionstatsbycompetition)
  .use(playergameprojectionstatsbydate)
  .use(playergameprojectionstatsbyplayer)
  .use(upcomingdfsslatesbycompetition)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
