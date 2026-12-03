import { Elysia } from 'elysia'
import { channels } from './modules/channels'
import { push } from './modules/push'
import { keys } from './modules/keys'
import { stats } from './modules/stats'
import { time } from './modules/time'

export const app = new Elysia().use(channels).use(push).use(keys).use(stats).use(time)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
