import { initTRPC } from '@trpc/server'
import { dealSplitsRouter } from './deal-splits'

const t = initTRPC.create()

export const appRouter = t.router({ dealSplits: dealSplitsRouter })
