import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productPriceDeleteJsonHandler = new Hono().delete(
  '/product.price.delete.json',
  tbValidator(
    'query',
    Type.Object({ product_id: Type.String(), group_prices: Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
