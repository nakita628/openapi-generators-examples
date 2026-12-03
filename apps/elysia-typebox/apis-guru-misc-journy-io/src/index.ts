import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { events } from './modules/events'
import { link } from './modules/link'
import { properties } from './modules/properties'
import { segments } from './modules/segments'
import { track } from './modules/track'
import { tracking } from './modules/tracking'
import { users } from './modules/users'
import { validate } from './modules/validate'

export const app = new Elysia()
  .use(accounts)
  .use(events)
  .use(link)
  .use(properties)
  .use(segments)
  .use(track)
  .use(tracking)
  .use(users)
  .use(validate)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
