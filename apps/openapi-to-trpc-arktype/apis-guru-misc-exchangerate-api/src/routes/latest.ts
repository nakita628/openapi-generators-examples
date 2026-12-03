import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const latestRouter = t.router({
  getLatestBaseCurrency: t.procedure
    .input(type({ base_currency: 'string' }))
    .output(
      type({
        'base?': type('string').describe('The currency code you supplied as base in your request'),
        'date?': type('string').describe('The date these exchange rates are for'),
        'rates?': type({ '[string]': 'number' }).describe(
          'Each supported currency code in terms of the base currency',
        ),
        'time_last_updated?': type('number.integer').describe(
          'The epoch time this set of exchange rates was generated',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
