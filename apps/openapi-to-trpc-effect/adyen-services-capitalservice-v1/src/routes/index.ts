import { initTRPC } from '@trpc/server'
import { dynamicOffersRouter } from './dynamic-offers'
import { grantAccountsRouter } from './grant-accounts'
import { grantOffersRouter } from './grant-offers'
import { grantsRouter } from './grants'

const t = initTRPC.create()

export const appRouter = t.router({
  dynamicOffers: dynamicOffersRouter,
  grantAccounts: grantAccountsRouter,
  grantOffers: grantOffersRouter,
  grants: grantsRouter,
})
