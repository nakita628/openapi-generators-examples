import { initTRPC } from '@trpc/server'
import { busRouter } from './bus'

const t = initTRPC.create()

export const appRouter = t.router({ bus: busRouter })
