import { initTRPC } from '@trpc/server'
import { ecosystemsRouter } from './ecosystems'

const t = initTRPC.create()

export const appRouter = t.router({ ecosystems: ecosystemsRouter })
