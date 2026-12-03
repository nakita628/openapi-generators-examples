import { Elysia } from 'elysia'
import { subscriptions } from './modules/subscriptions'

export const app = new Elysia().use(subscriptions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
