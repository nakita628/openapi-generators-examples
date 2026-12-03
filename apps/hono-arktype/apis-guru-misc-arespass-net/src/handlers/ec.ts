import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ecHandler = new Hono().get(
  '/ec',
  sValidator(
    'query',
    type({
      password: 'string',
      'outputFormat?': 'string',
      'penalty?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reqId?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
