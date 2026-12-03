import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PricingCountriesResponseSchema } from '../components'

const t = initTRPC.create()

export const getFullPricingRouter = t.router({
  getGetFullPricingOutboundType: t.procedure
    .input(type({ type: 'string', api_key: 'string', api_secret: 'string' }))
    .output(PricingCountriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
