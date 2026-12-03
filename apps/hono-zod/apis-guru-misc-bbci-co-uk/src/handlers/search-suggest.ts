import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchSuggestHandler = new Hono().get(
  '/search-suggest',
  sValidator(
    'query',
    z.object({
      q: z.string(),
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
