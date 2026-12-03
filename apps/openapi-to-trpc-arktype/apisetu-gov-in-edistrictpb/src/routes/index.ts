import { initTRPC } from '@trpc/server'
import { btcerRouter } from './btcer'
import { dtcerRouter } from './dtcer'
import { ewcerRouter } from './ewcer'
import { obcerRouter } from './obcer'
import { racerRouter } from './racer'
import { rscerRouter } from './rscer'
import { shcerRouter } from './shcer'

const t = initTRPC.create()

export const appRouter = t.router({
  btcer: btcerRouter,
  dtcer: dtcerRouter,
  ewcer: ewcerRouter,
  obcer: obcerRouter,
  racer: racerRouter,
  rscer: rscerRouter,
  shcer: shcerRouter,
})
