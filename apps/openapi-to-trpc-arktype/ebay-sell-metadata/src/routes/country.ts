import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SalesTaxJurisdictionsSchema } from '../components'

const t = initTRPC.create()

export const countryRouter = t.router({
  getCountryCountryCodeSalesTaxJurisdiction: t.procedure
    .input(type({ countryCode: 'string' }))
    .output(SalesTaxJurisdictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
