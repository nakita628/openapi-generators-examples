import { Elysia } from 'elysia'
import { dfsslatesbydate } from './modules/dfsslatesbydate'
import { playergameprojectionstatsbydate } from './modules/playergameprojectionstatsbydate'
import { playergameprojectionstatsbyplayer } from './modules/playergameprojectionstatsbyplayer'

export const app = new Elysia()
  .use(dfsslatesbydate)
  .use(playergameprojectionstatsbydate)
  .use(playergameprojectionstatsbyplayer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
