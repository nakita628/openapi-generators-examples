import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const marketHandler = new Hono()
  .get(
    '/market/spot/prices',
    sValidator(
      'query',
      z.object({ facility: z.string().exactOptional(), plan: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/market/spot/prices/history',
    sValidator(
      'query',
      z.object({
        facility: z.string(),
        plan: z.string(),
        metro: z.string().exactOptional(),
        from: z.string(),
        until: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/market/spot/prices/metros',
    sValidator(
      'query',
      z.object({ metro: z.string().exactOptional(), plan: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
