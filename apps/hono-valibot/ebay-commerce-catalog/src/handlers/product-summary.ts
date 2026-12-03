import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productSummaryHandler = new Hono().get(
  '/product_summary/search',
  sValidator(
    'query',
    v.partial(
      v.object({
        aspect_filter: v.string(),
        category_ids: v.string(),
        fieldgroups: v.string(),
        gtin: v.string(),
        limit: v.string(),
        mpn: v.string(),
        offset: v.string(),
        q: v.string(),
      }),
    ),
  ),
  sValidator('header', v.partial(v.object({ 'x-ebay-c-marketplace-id': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
