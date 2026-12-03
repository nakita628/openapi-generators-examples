import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const promotionsHandler = new Hono().get(
  '/promotions/priceoffers/flights/ond/:origin/:destination',
  tbValidator('param', Type.Object({ origin: Type.String(), destination: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      departureDate: Type.String(),
      returnDate: Type.String(),
      service: Type.Optional(Type.String({ default: 'amadeusBestPrice' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
