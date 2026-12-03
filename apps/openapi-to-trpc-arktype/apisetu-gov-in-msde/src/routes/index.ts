import { initTRPC } from '@trpc/server'
import { iticrRouter } from './iticr'

const t = initTRPC.create()

export const appRouter = t.router({ iticr: iticrRouter })
