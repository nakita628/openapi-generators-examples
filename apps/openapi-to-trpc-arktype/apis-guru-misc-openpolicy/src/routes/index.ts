import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { healthRouter } from './health'
import { v0Router } from './v0'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  health: healthRouter,
  v0: v0Router,
  v1: v1Router,
})
