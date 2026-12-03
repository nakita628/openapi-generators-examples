import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productVariantPriceDeleteJsonHandler = new Hono().delete(
  '/product.variant.price.delete.json',
  tbValidator(
    'query',
    Type.Object({ id: Type.String(), group_prices: Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
