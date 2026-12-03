import { Elysia } from 'elysia'
import { root } from './modules/root'
import { api } from './modules/api'
import { heartbeat } from './modules/heartbeat'
import { lbheartbeat } from './modules/lbheartbeat'
import { version } from './modules/version'
import { batch } from './modules/batch'
import { buckets } from './modules/buckets'
import { contributeJson } from './modules/contributeJson'

export const app = new Elysia()
  .use(root)
  .use(api)
  .use(heartbeat)
  .use(lbheartbeat)
  .use(version)
  .use(batch)
  .use(buckets)
  .use(contributeJson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
