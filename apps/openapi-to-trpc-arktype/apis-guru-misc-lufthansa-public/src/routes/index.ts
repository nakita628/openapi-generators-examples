import { initTRPC } from '@trpc/server'
import { cargoRouter } from './cargo'
import { offersRouter } from './offers'
import { operationsRouter } from './operations'
import { referencesRouter } from './references'

const t = initTRPC.create()

export const appRouter = t.router({
  cargo: cargoRouter,
  offers: offersRouter,
  operations: operationsRouter,
  references: referencesRouter,
})
