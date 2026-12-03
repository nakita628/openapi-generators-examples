import { Elysia } from 'elysia'
import { dumps } from './modules/dumps'
import { health } from './modules/health'
import { indexes } from './modules/indexes'
import { keys } from './modules/keys'
import { stats } from './modules/stats'
import { tasks } from './modules/tasks'
import { version } from './modules/version'

export const app = new Elysia()
  .use(dumps)
  .use(health)
  .use(indexes)
  .use(keys)
  .use(stats)
  .use(tasks)
  .use(version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
