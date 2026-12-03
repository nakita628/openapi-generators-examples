import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ItineraryPriceMetricSchema, WarningSchema } from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsItineraryPriceMetrics: t.procedure
    .input(
      type({
        originIataCode: type('string')
          .and(/[a-zA-Z]{3}/)
          .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters')),
        destinationIataCode: type('string')
          .and(/[a-zA-Z]{3}/)
          .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters')),
        departureDate: 'string',
        'currencyCode?': type('string')
          .and(/[a-zA-Z]{3}/)
          .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters')),
        'oneWay?': 'boolean',
      }),
    )
    .output(
      type({
        'data?': type(ItineraryPriceMetricSchema).array(),
        'meta?': type({
          'href?': type('string.url').describe('URL value'),
          'methods?': type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'OPTIONS'")
            .array()
            .describe('HTTP methods supported by the sibling URI'),
        }).describe('Links related to the returned objects(s)'),
        'warnings?': type(WarningSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
