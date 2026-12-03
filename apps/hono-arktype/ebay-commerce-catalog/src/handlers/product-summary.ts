import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productSummaryHandler = new Hono().get(
  '/product_summary/search',
  sValidator(
    'query',
    type({
      'aspect_filter?': 'string',
      'category_ids?': 'string',
      'fieldgroups?': 'string',
      'gtin?': 'string',
      'limit?': 'string',
      'mpn?': 'string',
      'offset?': 'string',
      'q?': 'string',
    }),
  ),
  sValidator('header', type({ 'x-ebay-c-marketplace-id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
