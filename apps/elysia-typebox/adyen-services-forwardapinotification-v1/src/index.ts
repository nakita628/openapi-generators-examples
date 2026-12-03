import { Elysia } from 'elysia'
import { webhooks } from './modules/webhooks'

export const app = new Elysia().use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
