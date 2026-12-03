import { initTRPC } from '@trpc/server'
import { getFullPricingRouter } from './get-full-pricing'
import { getPrefixPricingRouter } from './get-prefix-pricing'
import { getPricingRouter } from './get-pricing'

const t = initTRPC.create()

export const appRouter = t.router({
  getFullPricing: getFullPricingRouter,
  getPrefixPricing: getPrefixPricingRouter,
  getPricing: getPricingRouter,
})
