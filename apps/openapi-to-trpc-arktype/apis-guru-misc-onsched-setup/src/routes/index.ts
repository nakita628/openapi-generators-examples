import { initTRPC } from '@trpc/server'
import { setupRouter } from './setup'

const t = initTRPC.create()

export const appRouter = t.router({ setup: setupRouter })
