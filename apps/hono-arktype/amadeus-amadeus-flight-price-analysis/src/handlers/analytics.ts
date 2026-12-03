import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const analyticsHandler = new Hono().get(
  '/analytics/itinerary-price-metrics',
  sValidator(
    'query',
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
      'oneWay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
