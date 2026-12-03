import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EarningsRateObjectSchema, EarningsRateSchema, EarningsRatesSchema } from '../components'

const t = initTRPC.create()

export const EarningsRatesRouter = t.router({
  getEarningsRates: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(EarningsRatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEarningsRates: t.procedure
    .input(EarningsRateSchema)
    .output(EarningsRateObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEarningsRatesEarningsRateID: t.procedure
    .input(type({ EarningsRateID: 'string.uuid' }))
    .output(EarningsRateObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
