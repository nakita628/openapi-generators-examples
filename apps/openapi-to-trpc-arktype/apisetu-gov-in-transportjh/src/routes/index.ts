import { initTRPC } from '@trpc/server'
import { drvlcRouter } from './drvlc'
import { rvcerRouter } from './rvcer'

const t = initTRPC.create()

export const appRouter = t.router({ drvlc: drvlcRouter, rvcer: rvcerRouter })
