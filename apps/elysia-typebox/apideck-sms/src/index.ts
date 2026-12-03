import { Elysia } from 'elysia'
import { sms } from './modules/sms'

export const app = new Elysia().use(sms)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
