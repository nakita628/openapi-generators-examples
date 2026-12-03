import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cartMetaDataUnsetJsonHandler = new Hono().delete(
  '/cart.meta_data.unset.json',
  sValidator(
    'query',
    type({
      entity_id: 'string',
      'entity?': 'string',
      'store_id?': 'string',
      key: 'string',
      id: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
