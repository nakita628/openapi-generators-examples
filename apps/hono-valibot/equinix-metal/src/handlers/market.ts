import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const marketHandler = new Hono()
  .get(
    '/market/spot/prices',
    sValidator('query', v.partial(v.object({ facility: v.string(), plan: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/market/spot/prices/history',
    sValidator(
      'query',
      v.object({
        facility: v.string(),
        plan: v.string(),
        metro: v.optional(v.string()),
        from: v.string(),
        until: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/market/spot/prices/metros',
    sValidator('query', v.partial(v.object({ metro: v.string(), plan: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
