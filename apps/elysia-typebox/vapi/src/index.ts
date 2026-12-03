import { Elysia } from 'elysia'
import { assistant } from './modules/assistant'
import { squad } from './modules/squad'
import { call } from './modules/call'
import { chat } from './modules/chat'
import { campaign } from './modules/campaign'
import { v2 } from './modules/v2'
import { session } from './modules/session'
import { trafficAllocations } from './modules/trafficAllocations'
import { phoneNumber } from './modules/phoneNumber'
import { tool } from './modules/tool'
import { file } from './modules/file'
import { structuredOutput } from './modules/structuredOutput'
import { eval } from './modules/eval'
import { reporting } from './modules/reporting'
import { observability } from './modules/observability'
import { provider } from './modules/provider'
import { analytics } from './modules/analytics'

export const app = new Elysia()
  .use(assistant)
  .use(squad)
  .use(call)
  .use(chat)
  .use(campaign)
  .use(v2)
  .use(session)
  .use(trafficAllocations)
  .use(phoneNumber)
  .use(tool)
  .use(file)
  .use(structuredOutput)
  .use(eval)
  .use(reporting)
  .use(observability)
  .use(provider)
  .use(analytics)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
