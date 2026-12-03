import { initTRPC } from '@trpc/server'
import { assistantRouter } from './assistant'
import { squadRouter } from './squad'
import { callRouter } from './call'
import { chatRouter } from './chat'
import { campaignRouter } from './campaign'
import { v2Router } from './v2'
import { sessionRouter } from './session'
import { trafficAllocationsRouter } from './traffic-allocations'
import { phoneNumberRouter } from './phone-number'
import { toolRouter } from './tool'
import { fileRouter } from './file'
import { structuredOutputRouter } from './structured-output'
import { evalRouter } from './eval'
import { reportingRouter } from './reporting'
import { observabilityRouter } from './observability'
import { providerRouter } from './provider'
import { analyticsRouter } from './analytics'

const t = initTRPC.create()

export const appRouter = t.router({
  assistant: assistantRouter,
  squad: squadRouter,
  call: callRouter,
  chat: chatRouter,
  campaign: campaignRouter,
  v2: v2Router,
  session: sessionRouter,
  trafficAllocations: trafficAllocationsRouter,
  phoneNumber: phoneNumberRouter,
  tool: toolRouter,
  file: fileRouter,
  structuredOutput: structuredOutputRouter,
  eval: evalRouter,
  reporting: reportingRouter,
  observability: observabilityRouter,
  provider: providerRouter,
  analytics: analyticsRouter,
})
