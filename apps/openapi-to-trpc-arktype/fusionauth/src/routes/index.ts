import { initTRPC } from '@trpc/server'
import { wellKnownRouter } from './well-known'
import { apiRouter } from './api'
import { oauth2Router } from './oauth2'

const t = initTRPC.create()

export const appRouter = t.router({
  wellKnown: wellKnownRouter,
  api: apiRouter,
  oauth2: oauth2Router,
})
