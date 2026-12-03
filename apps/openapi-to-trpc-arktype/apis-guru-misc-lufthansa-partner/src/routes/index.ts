import { initTRPC } from '@trpc/server'
import { baggageRouter } from './baggage'
import { offersRouter } from './offers'
import { ordersRouter } from './orders'
import { preflightRouter } from './preflight'
import { promotionsRouter } from './promotions'
import { referencesRouter } from './references'

const t = initTRPC.create()

export const appRouter = t.router({
  baggage: baggageRouter,
  offers: offersRouter,
  orders: ordersRouter,
  preflight: preflightRouter,
  promotions: promotionsRouter,
  references: referencesRouter,
})
