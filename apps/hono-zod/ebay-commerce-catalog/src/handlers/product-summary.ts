import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productSummaryHandler = new Hono().get(
  '/product_summary/search',
  sValidator(
    'query',
    z.object({
      aspect_filter: z.string().exactOptional(),
      category_ids: z.string().exactOptional(),
      fieldgroups: z.string().exactOptional(),
      gtin: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      mpn: z.string().exactOptional(),
      offset: z.string().exactOptional(),
      q: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
