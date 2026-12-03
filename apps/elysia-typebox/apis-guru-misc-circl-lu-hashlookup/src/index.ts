import { Elysia } from 'elysia'
import { bulk } from './modules/bulk'
import { children } from './modules/children'
import { info } from './modules/info'
import { lookup } from './modules/lookup'
import { parents } from './modules/parents'
import { session } from './modules/session'
import { stats } from './modules/stats'

export const app = new Elysia()
  .use(bulk)
  .use(children)
  .use(info)
  .use(lookup)
  .use(parents)
  .use(session)
  .use(stats)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
