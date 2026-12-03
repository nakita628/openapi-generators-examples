import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accountCartListJsonHandler = new Hono().get(
  '/account.cart.list.json',
  sValidator(
    'query',
    type({
      'params?': 'string',
      'exclude?': 'string',
      'request_from_date?': 'string',
      'request_to_date?': 'string',
      'store_url?': 'string',
      'store_key?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
