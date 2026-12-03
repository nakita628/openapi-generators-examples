import { initTRPC } from '@trpc/server'
import { micerRouter } from './micer'
import { pvcerRouter } from './pvcer'

const t = initTRPC.create()

export const appRouter = t.router({ micer: micerRouter, pvcer: pvcerRouter })
