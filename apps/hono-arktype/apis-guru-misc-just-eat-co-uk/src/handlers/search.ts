import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const searchHandler = new Hono()
  .get(
    '/search/autocomplete/:tenant',
    sValidator('param', type({ tenant: 'string' })),
    sValidator(
      'query',
      type({
        searchTerm: 'string',
        latlong: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).array(),
          ).and(type('unknown[] == 2')),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/restaurants/:tenant',
    sValidator('param', type({ tenant: 'string' })),
    sValidator(
      'query',
      type({
        searchTerm: 'string',
        latlong: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).array(),
          ).and(type('unknown[] == 2')),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
