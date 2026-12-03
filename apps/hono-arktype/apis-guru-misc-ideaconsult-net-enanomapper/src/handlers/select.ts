import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const selectHandler = new Hono()
  .get(
    '/select',
    sValidator(
      'query',
      type({
        'q?': 'string',
        'fq?': 'string',
        'fl?': 'string',
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'wt?': "'json' | 'xml' | 'csv'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/select',
    sValidator('query', type({ 'wt?': "'json' | 'xml'" })),
    sValidator(
      'json',
      type({
        'facet?': type({}),
        'params?': type({ 'fl?': 'string[]', 'rows?': 'number.integer' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
