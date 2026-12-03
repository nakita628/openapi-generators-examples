import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const analyticsHandler = new Hono().get(
  '/analytics/itinerary-price-metrics',
  sValidator(
    'query',
    z.object({
      originIataCode: z
        .string()
        .regex(/[a-zA-Z]{3}/)
        .length(3),
      destinationIataCode: z
        .string()
        .regex(/[a-zA-Z]{3}/)
        .length(3),
      departureDate: z.string(),
      currencyCode: z
        .string()
        .regex(/[a-zA-Z]{3}/)
        .length(3)
        .default('EUR')
        .exactOptional(),
      oneWay: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
