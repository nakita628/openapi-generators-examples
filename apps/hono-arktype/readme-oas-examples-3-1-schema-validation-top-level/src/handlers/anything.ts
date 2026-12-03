import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const anythingHandler = new Hono().get(
  '/anything/numbers',
  sValidator(
    'query',
    type({
      'id-exclusive-required': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 10 & number < 20 & number % 2'),
      'id-exclusive-required-schema-v4': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 10 & number < 20 & number % 2'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
