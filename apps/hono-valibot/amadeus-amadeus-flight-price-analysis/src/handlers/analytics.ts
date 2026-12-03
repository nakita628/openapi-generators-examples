import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const analyticsHandler = new Hono().get(
  '/analytics/itinerary-price-metrics',
  sValidator(
    'query',
    v.object({
      originIataCode: v.pipe(v.string(), v.regex(/[a-zA-Z]{3}/), v.codePoints(3)),
      destinationIataCode: v.pipe(v.string(), v.regex(/[a-zA-Z]{3}/), v.codePoints(3)),
      departureDate: v.string(),
      currencyCode: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]{3}/), v.codePoints(3)), 'EUR'),
      oneWay: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
