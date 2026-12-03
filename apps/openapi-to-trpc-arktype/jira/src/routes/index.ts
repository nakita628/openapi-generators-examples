import { initTRPC } from '@trpc/server'
import { restRouter } from './rest'

const t = initTRPC.create()

export const appRouter = t.router({ rest: restRouter })
