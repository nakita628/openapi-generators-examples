import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cartInfoJsonHandler = new Hono().get(
  '/cart.info.json',
  sValidator(
    'query',
    type({
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
