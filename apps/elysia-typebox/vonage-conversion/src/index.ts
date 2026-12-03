import { Elysia } from 'elysia'
import { sms } from './modules/sms'
import { voice } from './modules/voice'

export const app = new Elysia().use(sms).use(voice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
