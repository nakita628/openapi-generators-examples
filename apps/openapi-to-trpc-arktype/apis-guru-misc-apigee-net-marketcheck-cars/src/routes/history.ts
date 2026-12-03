import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HistoricalListingSchema } from '../components'

const t = initTRPC.create()

export const historyRouter = t.router({
  getHistoryCarUkVrm: t.procedure
    .input(
      type({
        'api_key?': 'string',
        vrm: 'string',
        'page?': 'number',
        'include_duplicates?': 'boolean',
        'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      }),
    )
    .output(type(HistoricalListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHistoryCarVin: t.procedure
    .input(
      type({
        'api_key?': 'string',
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
        'fields?': 'string',
        'page?': 'number',
        'include_duplicates?': 'boolean',
        'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      }),
    )
    .output(type(HistoricalListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
