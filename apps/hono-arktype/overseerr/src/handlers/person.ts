import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const personHandler = new Hono()
  .get(
    '/person/:personId',
    sValidator(
      'param',
      type({
        personId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('query', type({ 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/person/:personId/combined_credits',
    sValidator(
      'param',
      type({
        personId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('query', type({ 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
