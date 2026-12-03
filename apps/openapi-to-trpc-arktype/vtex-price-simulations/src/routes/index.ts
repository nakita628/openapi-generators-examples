import { initTRPC } from '@trpc/server'
import { vRouter } from './v'
import { sessionsRouter } from './sessions'

const t = initTRPC.create()

export const appRouter = t.router({ v: vRouter, sessions: sessionsRouter })
