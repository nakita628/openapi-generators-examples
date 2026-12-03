import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const entityHandler = new Hono()
  .get(
    '/entity/v1',
    sValidator(
      'query',
      type({
        'entity_id?': 'string',
        'entity_name?': 'string',
        'entity_type?': 'string',
        'app_token?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-app-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entity/v1/:relation',
    sValidator('param', type({ relation: "'parent' | 'child' | 'sibling' | 'peer'" })),
    sValidator(
      'query',
      type({
        entity_id: 'string',
        'variable_id?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'app_token?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-app-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
