import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TaxRatesSchema } from '../components'

const t = initTRPC.create()

export const TaxRatesRouter = t.router({
  getTaxRates: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string' }))
    .output(TaxRatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaxRates: t.procedure
    .input(TaxRatesSchema)
    .output(TaxRatesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxRates: t.procedure
    .input(TaxRatesSchema)
    .output(TaxRatesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxRatesTaxType: t.procedure
    .input(type({ TaxType: 'string' }))
    .output(TaxRatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
