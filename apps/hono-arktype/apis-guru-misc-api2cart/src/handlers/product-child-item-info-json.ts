import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productChildItemInfoJsonHandler = new Hono().get(
  '/product.child_item.info.json',
  sValidator(
    'query',
    type({
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      product_id: 'string',
      id: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'currency_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
