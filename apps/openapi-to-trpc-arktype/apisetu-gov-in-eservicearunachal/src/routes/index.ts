import { initTRPC } from '@trpc/server'
import { chcerRouter } from './chcer'
import { dmcerRouter } from './dmcer'
import { dpcerRouter } from './dpcer'
import { incerRouter } from './incer'
import { rscerRouter } from './rscer'
import { shcerRouter } from './shcer'

const t = initTRPC.create()

export const appRouter = t.router({
  chcer: chcerRouter,
  dmcer: dmcerRouter,
  dpcer: dpcerRouter,
  incer: incerRouter,
  rscer: rscerRouter,
  shcer: shcerRouter,
})
