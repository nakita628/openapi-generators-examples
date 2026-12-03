import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dealItemHandler = new Hono().get(
  '/deal_item',
  sValidator(
    'query',
    type({
      'category_ids?': 'string',
      'commissionable?': 'string',
      'delivery_country?': 'string',
      'limit?': 'string',
      'offset?': 'string',
    }),
  ),
  sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
