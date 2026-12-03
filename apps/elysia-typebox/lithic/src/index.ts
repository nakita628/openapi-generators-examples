import { Elysia } from 'elysia'
import { v1 } from './modules/v1'
import { v2 } from './modules/v2'
import { webhooks } from './modules/webhooks'

export const app = new Elysia().use(v1).use(v2).use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
