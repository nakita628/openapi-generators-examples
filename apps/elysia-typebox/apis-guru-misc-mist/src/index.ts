import { Elysia } from 'elysia'
import { api } from './modules/api'
import { webhookExample } from './modules/webhookExample'

export const app = new Elysia().use(api).use(webhookExample)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
