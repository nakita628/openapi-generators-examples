import { initTRPC } from '@trpc/server'
import { disputesRouter } from './disputes'

const t = initTRPC.create()

export const appRouter = t.router({ disputes: disputesRouter })
