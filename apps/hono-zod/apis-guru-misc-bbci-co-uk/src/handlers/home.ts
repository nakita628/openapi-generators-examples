import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const homeHandler = new Hono().get(
  '/home/highlights',
  sValidator(
    'query',
    z.object({
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
