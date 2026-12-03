import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cartMetaDataSetJsonHandler = new Hono().post(
  '/cart.meta_data.set.json',
  sValidator(
    'query',
    type({
      entity_id: 'string',
      'entity?': 'string',
      'store_id?': 'string',
      key: 'string',
      value: 'string',
      namespace: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
