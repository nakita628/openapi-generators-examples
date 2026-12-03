import { initTRPC } from '@trpc/server'
import { thingsRouter } from './things'
import { retainedMessageRouter } from './retained-message'
import { apiRouter } from './api'
import { topicsRouter } from './topics'

const t = initTRPC.create()

export const appRouter = t.router({
  things: thingsRouter,
  retainedMessage: retainedMessageRouter,
  api: apiRouter,
  topics: topicsRouter,
})
