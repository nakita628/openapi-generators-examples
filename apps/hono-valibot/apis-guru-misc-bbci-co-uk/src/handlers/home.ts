import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const homeHandler = new Hono().get(
  '/home/highlights',
  sValidator(
    'query',
    v.object({
      lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
