import { Elysia } from 'elysia'
import { report } from './modules/report'
import { settings } from './modules/settings'
import { subscriptions } from './modules/subscriptions'
import { subscriptionsGroup } from './modules/subscriptionsGroup'

export const app = new Elysia().use(report).use(settings).use(subscriptions).use(subscriptionsGroup)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
