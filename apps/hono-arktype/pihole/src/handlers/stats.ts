import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const statsHandler = new Hono()
  .get('/stats/summary', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/summary', (c) => { throw new Error('Not implemented') })
  .get('/stats/upstreams', (c) => { throw new Error('Not implemented') })
  .get('/stats/database/upstreams', (c) => { throw new Error('Not implemented') })
  .get(
    '/stats/top_domains',
    sValidator(
      'query',
      type({
        'blocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
