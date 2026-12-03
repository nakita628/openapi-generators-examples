import { initTRPC } from '@trpc/server'
import { mrcerRouter } from './mrcer'

const t = initTRPC.create()

export const appRouter = t.router({ mrcer: mrcerRouter })
