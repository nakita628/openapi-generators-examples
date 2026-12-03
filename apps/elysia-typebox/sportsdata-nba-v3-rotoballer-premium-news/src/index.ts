import { Elysia } from 'elysia'
import { rotoballerpremiumnews } from './modules/rotoballerpremiumnews'
import { rotoballerpremiumnewsbydate } from './modules/rotoballerpremiumnewsbydate'
import { rotoballerpremiumnewsbyplayerid } from './modules/rotoballerpremiumnewsbyplayerid'

export const app = new Elysia()
  .use(rotoballerpremiumnews)
  .use(rotoballerpremiumnewsbydate)
  .use(rotoballerpremiumnewsbyplayerid)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
