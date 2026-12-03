import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventItemHandler = new Hono().get(
  '/event_item',
  sValidator(
    'query',
    type({
      'category_ids?': 'string',
      'delivery_country?': 'string',
      event_ids: 'string',
      'limit?': 'string',
      'offset?': 'string',
    }),
  ),
  sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
