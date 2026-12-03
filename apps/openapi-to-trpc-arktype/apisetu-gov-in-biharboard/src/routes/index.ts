import { initTRPC } from '@trpc/server'
import { sscerRouter } from './sscer'
import { svcerRouter } from './svcer'

const t = initTRPC.create()

export const appRouter = t.router({ sscer: sscerRouter, svcer: svcerRouter })
