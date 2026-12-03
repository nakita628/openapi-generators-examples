import { Elysia } from 'elysia'
import { channels } from './modules/channels'
import { keys } from './modules/keys'
import { push } from './modules/push'
import { stats } from './modules/stats'
import { time } from './modules/time'

export const app = new Elysia().use(channels).use(keys).use(push).use(stats).use(time)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
