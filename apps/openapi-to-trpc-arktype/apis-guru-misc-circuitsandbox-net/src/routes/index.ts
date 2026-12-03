import { initTRPC } from '@trpc/server'
import { conversationsRouter } from './conversations'
import { rtcRouter } from './rtc'
import { spacesRouter } from './spaces'
import { telephonyRouter } from './telephony'
import { usersRouter } from './users'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  conversations: conversationsRouter,
  rtc: rtcRouter,
  spaces: spacesRouter,
  telephony: telephonyRouter,
  users: usersRouter,
  webhooks: webhooksRouter,
})
