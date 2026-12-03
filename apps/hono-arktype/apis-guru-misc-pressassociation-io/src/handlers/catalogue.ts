import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const catalogueHandler = new Hono()
  .get('/catalogue', (c) => { throw new Error('Not implemented') })
  .get('/catalogue/:catalogueId', sValidator('param', type({ catalogueId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/catalogue/:catalogueId/asset',
    sValidator('param', type({ catalogueId: 'string' })),
    sValidator(
      'query',
      type({
        'title?': 'string',
        'start?': type('string').and(/date-time/),
        'end?': type('string').and(/date-time/),
        'updatedAfter?': type('string').and(/date-time/),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogue/:catalogueId/asset/:assetId',
    sValidator('param', type({ catalogueId: 'string', assetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
