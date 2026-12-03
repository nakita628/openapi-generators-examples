import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dataHandler = new Hono()
  .get(
    '/data/v1/availability/',
    sValidator('query', type({ entity_id: 'string', 'app_token?': 'string' })),
    sValidator('header', type({ 'x-app-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/constraint/:variable',
    sValidator('param', type({ variable: 'string' })),
    sValidator(
      'query',
      type({ entity_id: 'string', constraint: 'string', 'app_token?': 'string' }),
    ),
    sValidator('header', type({ 'x-app-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/map/new',
    sValidator(
      'query',
      type({
        variable: 'string',
        entity_id: 'string',
        'constraint?': 'string',
        'app_token?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-app-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/values',
    sValidator(
      'query',
      type({
        variable: 'string',
        'entity_id?': 'string',
        'forecast?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'describe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'format?': "'google'",
        'app_token?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-app-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
