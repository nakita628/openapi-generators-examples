import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const regionDailySalesHandler = new Hono().get(
  '/regionDailySales',
  tbValidator(
    'query',
    Type.Object({
      jwt: Type.String(),
      brandName: Type.String(),
      regionName: Type.String(),
      day: Type.String({ format: 'date' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
