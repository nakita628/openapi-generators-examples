import { Elysia } from 'elysia'
import { alerts } from './modules/alerts'
import { categories } from './modules/categories'
import { events } from './modules/events'
import { prepaid } from './modules/prepaid'
import { scripts } from './modules/scripts'
import { subscriptions } from './modules/subscriptions'
import { teams } from './modules/teams'
import { users } from './modules/users'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(alerts)
  .use(categories)
  .use(events)
  .use(prepaid)
  .use(scripts)
  .use(subscriptions)
  .use(teams)
  .use(users)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
