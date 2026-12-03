import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const basketInfoJsonHandler = new Hono().get(
  '/basket.info.json',
  sValidator(
    'query',
    type({
      id: 'string',
      'store_id?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
