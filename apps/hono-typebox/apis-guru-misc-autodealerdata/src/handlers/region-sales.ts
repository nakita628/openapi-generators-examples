import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const regionSalesHandler = new Hono().get(
  '/regionSales',
  tbValidator(
    'query',
    Type.Object({
      jwt: Type.String(),
      brandName: Type.String(),
      regionName: Type.String(),
      month: Type.String({ format: 'date' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
