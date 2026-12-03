import { initTRPC } from '@trpc/server'
import { escerRouter } from './escer'
import { skcerRouter } from './skcer'

const t = initTRPC.create()

export const appRouter = t.router({ escer: escerRouter, skcer: skcerRouter })
