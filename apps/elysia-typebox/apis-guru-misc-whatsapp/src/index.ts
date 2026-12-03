import { Elysia } from 'elysia'
import { account } from './modules/account'
import { certificates } from './modules/certificates'
import { contacts } from './modules/contacts'
import { groups } from './modules/groups'
import { health } from './modules/health'
import { media } from './modules/media'
import { messages } from './modules/messages'
import { metrics } from './modules/metrics'
import { settings } from './modules/settings'
import { stats } from './modules/stats'
import { support } from './modules/support'
import { users } from './modules/users'

export const app = new Elysia()
  .use(account)
  .use(certificates)
  .use(contacts)
  .use(groups)
  .use(health)
  .use(media)
  .use(messages)
  .use(metrics)
  .use(settings)
  .use(stats)
  .use(support)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
