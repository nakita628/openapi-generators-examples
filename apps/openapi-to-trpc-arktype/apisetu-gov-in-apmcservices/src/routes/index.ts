import { initTRPC } from '@trpc/server'
import { apmclRouter } from './apmcl'

const t = initTRPC.create()

export const appRouter = t.router({ apmcl: apmclRouter })
