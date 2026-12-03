import { Elysia } from 'elysia'
import { payments } from './modules/payments'

export const app = new Elysia().use(payments)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
