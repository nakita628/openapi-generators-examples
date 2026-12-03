import { Elysia } from 'elysia'
import { analytics } from './modules/analytics'
import { balance } from './modules/balance'
import { contacts } from './modules/contacts'
import { hooks } from './modules/hooks'
import { lookup } from './modules/lookup'
import { pricing } from './modules/pricing'
import { sms } from './modules/sms'
import { status } from './modules/status'
import { validateForVoice } from './modules/validateForVoice'
import { voice } from './modules/voice'

export const app = new Elysia()
  .use(analytics)
  .use(balance)
  .use(contacts)
  .use(hooks)
  .use(lookup)
  .use(pricing)
  .use(sms)
  .use(status)
  .use(validateForVoice)
  .use(voice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
