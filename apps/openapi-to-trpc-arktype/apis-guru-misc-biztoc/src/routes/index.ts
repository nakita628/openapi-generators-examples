import { initTRPC } from '@trpc/server'
import { aiRouter } from './ai'

const t = initTRPC.create()

export const appRouter = t.router({ ai: aiRouter })
