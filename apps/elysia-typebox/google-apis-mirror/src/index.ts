import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { contacts } from './modules/contacts'
import { locations } from './modules/locations'
import { settings } from './modules/settings'
import { subscriptions } from './modules/subscriptions'
import { timeline } from './modules/timeline'

export const app = new Elysia()
  .use(accounts)
  .use(contacts)
  .use(locations)
  .use(settings)
  .use(subscriptions)
  .use(timeline)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
