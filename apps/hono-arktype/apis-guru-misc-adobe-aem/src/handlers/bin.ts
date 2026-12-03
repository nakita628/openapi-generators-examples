import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const binHandler = new Hono()
  .get(
    '/bin/querybuilder.json',
    sValidator(
      'query',
      type({
        path: 'string',
        'p.limit': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        '1_property': 'string',
        '1_property.value': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bin/querybuilder.json',
    sValidator(
      'query',
      type({
        path: 'string',
        'p.limit': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        '1_property': 'string',
        '1_property.value': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
