import { initTRPC } from '@trpc/server'
import { posRouter } from './pos'

const t = initTRPC.create()

export const appRouter = t.router({ pos: posRouter })
