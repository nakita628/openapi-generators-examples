import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statsHandler = new Hono()
  .get('/stats/summary', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/summary', (c) => { throw new Error('Not implemented') })
  .get('/stats/upstreams', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/upstreams', (c) => { throw new Error('Not implemented') })
  .get(
    '/stats/top_domains',
    sValidator(
      'query',
      z.object({
        blocked: z.stringbool().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/stats/database/top_domains', (c) => { throw new Error('Not implemented') })
  .get('/stats/top_clients', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/top_clients', (c) => { throw new Error('Not implemented') })
  .get('/stats/query_types', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/query_types', (c) => { throw new Error('Not implemented') })
  .get(
    '/stats/recent_blocked',
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
