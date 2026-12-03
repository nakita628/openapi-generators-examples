import { Elysia } from 'elysia'
import { root } from './modules/root'
import { webhooks } from './modules/webhooks'

export const app = new Elysia().use(root).use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
