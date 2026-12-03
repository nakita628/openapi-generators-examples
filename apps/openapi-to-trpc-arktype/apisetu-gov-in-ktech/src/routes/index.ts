import { initTRPC } from '@trpc/server'
import { cocerRouter } from './cocer'
import { rfcerRouter } from './rfcer'

const t = initTRPC.create()

export const appRouter = t.router({ cocer: cocerRouter, rfcer: rfcerRouter })
