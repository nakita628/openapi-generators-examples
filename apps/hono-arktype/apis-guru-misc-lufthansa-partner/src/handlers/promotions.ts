import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const promotionsHandler = new Hono().get(
  '/promotions/priceoffers/flights/ond/:origin/:destination',
  sValidator('param', type({ origin: 'string', destination: 'string' })),
  sValidator(
    'query',
    type({ departureDate: 'string', returnDate: 'string', 'service?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
