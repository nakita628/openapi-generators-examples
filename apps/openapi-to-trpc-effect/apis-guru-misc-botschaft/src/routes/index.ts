import { initTRPC } from '@trpc/server'
import { configRouter } from './config'
import { discordRouter } from './discord'
import { slackRouter } from './slack'
import { snsRouter } from './sns'
import { topicRouter } from './topic'
import { twilioRouter } from './twilio'

const t = initTRPC.create()

export const appRouter = t.router({
  config: configRouter,
  discord: discordRouter,
  slack: slackRouter,
  sns: snsRouter,
  topic: topicRouter,
  twilio: twilioRouter,
})
