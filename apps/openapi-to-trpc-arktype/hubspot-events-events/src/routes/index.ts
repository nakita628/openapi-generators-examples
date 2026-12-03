import { initTRPC } from '@trpc/server'
import { eventsRouter } from './events'

const t = initTRPC.create()

export const appRouter = t.router({ events: eventsRouter })
