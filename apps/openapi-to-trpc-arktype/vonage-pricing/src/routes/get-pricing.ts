import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PricingCountryResponseSchema } from '../components'

const t = initTRPC.create()

export const getPricingRouter = t.router({
  getGetPricingOutboundType: t.procedure
    .input(type({ type: 'string', api_key: 'string', api_secret: 'string', country: 'string' }))
    .output(PricingCountryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
