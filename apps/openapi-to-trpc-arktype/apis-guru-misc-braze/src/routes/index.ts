import { initTRPC } from '@trpc/server'
import { campaignsRouter } from './campaigns'
import { canvasRouter } from './canvas'
import { contentBlocksRouter } from './content-blocks'
import { emailRouter } from './email'
import { eventsRouter } from './events'
import { feedRouter } from './feed'
import { kpiRouter } from './kpi'
import { messagesRouter } from './messages'
import { segmentsRouter } from './segments'
import { sendsRouter } from './sends'
import { sessionsRouter } from './sessions'
import { subscriptionRouter } from './subscription'
import { templatesRouter } from './templates'

const t = initTRPC.create()

export const appRouter = t.router({
  campaigns: campaignsRouter,
  canvas: canvasRouter,
  contentBlocks: contentBlocksRouter,
  email: emailRouter,
  events: eventsRouter,
  feed: feedRouter,
  kpi: kpiRouter,
  messages: messagesRouter,
  segments: segmentsRouter,
  sends: sendsRouter,
  sessions: sessionsRouter,
  subscription: subscriptionRouter,
  templates: templatesRouter,
})
