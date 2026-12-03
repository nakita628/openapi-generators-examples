import { Elysia } from 'elysia'
import { calendars } from './modules/calendars'
import { channels } from './modules/channels'
import { colors } from './modules/colors'
import { freebusy } from './modules/freebusy'
import { users } from './modules/users'

export const app = new Elysia().use(calendars).use(channels).use(colors).use(freebusy).use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
