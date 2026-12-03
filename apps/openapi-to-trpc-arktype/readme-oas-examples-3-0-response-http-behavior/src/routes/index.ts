import { initTRPC } from '@trpc/server'
import { cacheRouter } from './cache'
import { statusRouter } from './status'

const t = initTRPC.create()

export const appRouter = t.router({ cache: cacheRouter, status: statusRouter })
