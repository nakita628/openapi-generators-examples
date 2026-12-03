import { initTRPC } from '@trpc/server'
import { hpcerRouter } from './hpcer'

const t = initTRPC.create()

export const appRouter = t.router({ hpcer: hpcerRouter })
