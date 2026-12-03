import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({ root: rootRouter })
