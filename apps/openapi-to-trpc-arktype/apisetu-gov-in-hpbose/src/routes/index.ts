import { initTRPC } from '@trpc/server'
import { hvcerRouter } from './hvcer'
import { svcerRouter } from './svcer'

const t = initTRPC.create()

export const appRouter = t.router({ hvcer: hvcerRouter, svcer: svcerRouter })
