import { initTRPC } from '@trpc/server'
import { dpcerRouter } from './dpcer'

const t = initTRPC.create()

export const appRouter = t.router({ dpcer: dpcerRouter })
