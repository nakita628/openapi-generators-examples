import { initTRPC } from '@trpc/server'
import { pecerRouter } from './pecer'

const t = initTRPC.create()

export const appRouter = t.router({ pecer: pecerRouter })
