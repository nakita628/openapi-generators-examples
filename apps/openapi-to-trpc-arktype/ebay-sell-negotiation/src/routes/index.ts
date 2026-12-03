import { initTRPC } from '@trpc/server'
import { findEligibleItemsRouter } from './find-eligible-items'
import { sendOfferToInterestedBuyersRouter } from './send-offer-to-interested-buyers'

const t = initTRPC.create()

export const appRouter = t.router({
  findEligibleItems: findEligibleItemsRouter,
  sendOfferToInterestedBuyers: sendOfferToInterestedBuyersRouter,
})
