import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const promotionsHandler = new Hono().get(
  '/promotions/priceoffers/flights/ond/:origin/:destination',
  sValidator('param', v.object({ origin: v.string(), destination: v.string() })),
  sValidator(
    'query',
    v.object({
      departureDate: v.string(),
      returnDate: v.string(),
      service: v.optional(v.string(), 'amadeusBestPrice'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
