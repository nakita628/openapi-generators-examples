import { initTRPC } from '@trpc/server'
import { cvcerRouter } from './cvcer'

const t = initTRPC.create()

export const appRouter = t.router({ cvcer: cvcerRouter })
