import { initTRPC } from '@trpc/server'
import { ctcerRouter } from './ctcer'
import { ewcerRouter } from './ewcer'
import { incerRouter } from './incer'
import { rscerRouter } from './rscer'

const t = initTRPC.create()

export const appRouter = t.router({
  ctcer: ctcerRouter,
  ewcer: ewcerRouter,
  incer: incerRouter,
  rscer: rscerRouter,
})
