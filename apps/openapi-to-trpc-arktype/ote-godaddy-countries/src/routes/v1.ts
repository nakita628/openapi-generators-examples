import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArrayOfCountrySchema, ArrayOfCountrySummarySchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Countries: t.procedure
    .input(
      type({
        marketId: 'string',
        'regionTypeId?': 'number.integer',
        'regionName?': 'string',
        'sort?': "'key' | 'label'",
        'order?': "'ascending' | 'descending'",
      }),
    )
    .output(ArrayOfCountrySummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CountriesCountryKey: t.procedure
    .input(
      type({
        countryKey: 'string',
        marketId: 'string',
        'sort?': "'key' | 'label'",
        'order?': "'ascending' | 'descending'",
      }),
    )
    .output(ArrayOfCountrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
