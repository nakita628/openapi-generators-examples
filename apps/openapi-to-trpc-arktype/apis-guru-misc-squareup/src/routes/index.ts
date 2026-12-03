import { initTRPC } from '@trpc/server'
import { mobileRouter } from './mobile'
import { oauth2Router } from './oauth2'
import { v1Router } from './v1'
import { v2Router } from './v2'

const t = initTRPC.create()

export const appRouter = t.router({
  mobile: mobileRouter,
  oauth2: oauth2Router,
  v1: v1Router,
  v2: v2Router,
})
