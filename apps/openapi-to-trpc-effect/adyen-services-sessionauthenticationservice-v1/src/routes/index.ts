import { initTRPC } from '@trpc/server'
import { sessionsRouter } from './sessions'

const t = initTRPC.create()

export const appRouter = t.router({ sessions: sessionsRouter })
