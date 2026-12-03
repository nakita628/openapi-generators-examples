import { initTRPC } from '@trpc/server'
import { btcerRouter } from './btcer'
import { dtcerRouter } from './dtcer'
import { rmcerRouter } from './rmcer'

const t = initTRPC.create()

export const appRouter = t.router({ btcer: btcerRouter, dtcer: dtcerRouter, rmcer: rmcerRouter })
