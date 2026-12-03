import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const pricingRouter = t.router({
  getPricingCountryCurrencyCurrency: t.procedure
    .input(type({ country: 'string', currency: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
