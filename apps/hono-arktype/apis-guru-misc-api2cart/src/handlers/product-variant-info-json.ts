import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productVariantInfoJsonHandler = new Hono().get(
  '/product.variant.info.json',
  sValidator(
    'query',
    type({ 'params?': 'string', 'exclude?': 'string', id: 'string', 'store_id?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
