import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SpotMarketPricesListSchema,
  SpotMarketPricesPerMetroListSchema,
  SpotPricesHistoryReportSchema,
} from '../components'

const t = initTRPC.create()

export const marketRouter = t.router({
  getMarketSpotPrices: t.procedure
    .input(type({ 'facility?': 'string', 'plan?': 'string' }))
    .output(SpotMarketPricesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketSpotPricesHistory: t.procedure
    .input(
      type({
        facility: 'string',
        plan: 'string',
        'metro?': 'string',
        from: 'string',
        until: 'string',
      }),
    )
    .output(SpotPricesHistoryReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketSpotPricesMetros: t.procedure
    .input(type({ 'metro?': 'string', 'plan?': 'string' }))
    .output(SpotMarketPricesPerMetroListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
