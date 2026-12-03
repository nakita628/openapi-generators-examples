import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchSuggestHandler = new Hono().get(
  '/search-suggest',
  sValidator(
    'query',
    v.object({
      q: v.string(),
      lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
