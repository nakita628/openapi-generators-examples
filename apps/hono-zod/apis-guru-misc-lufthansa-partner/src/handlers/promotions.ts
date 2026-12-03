import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const promotionsHandler = new Hono().get(
  '/promotions/priceoffers/flights/ond/:origin/:destination',
  sValidator('param', z.object({ origin: z.string(), destination: z.string() })),
  sValidator(
    'query',
    z.object({
      departureDate: z.string(),
      returnDate: z.string(),
      service: z.string().default('amadeusBestPrice').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
