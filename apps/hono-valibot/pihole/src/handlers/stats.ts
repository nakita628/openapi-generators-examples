import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statsHandler = new Hono()
  .get('/stats/summary', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/summary', (c) => { throw new Error('Not implemented') })
  .get('/stats/upstreams', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/upstreams', (c) => { throw new Error('Not implemented') })
  .get(
    '/stats/top_domains',
    sValidator(
      'query',
      v.partial(
        v.object({
          blocked: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
