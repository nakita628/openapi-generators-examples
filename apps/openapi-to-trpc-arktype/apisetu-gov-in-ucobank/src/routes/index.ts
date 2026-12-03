import { initTRPC } from '@trpc/server'
import { tdcerRouter } from './tdcer'

const t = initTRPC.create()

export const appRouter = t.router({ tdcer: tdcerRouter })
