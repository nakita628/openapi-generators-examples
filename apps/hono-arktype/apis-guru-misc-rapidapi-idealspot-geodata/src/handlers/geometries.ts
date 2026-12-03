import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const geometriesHandler = new Hono()
  .get(
    '/geometries/geometry',
    sValidator('query', type({ 'location[]': 'string' })),
    sValidator('header', type({ 'x-rapidapi-key': 'string', 'x-rapidapi-host': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geometries/regions/intersecting/:latitude/:longitude',
    sValidator(
      'param',
      type({
        latitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        longitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'x-rapidapi-key': 'string', 'x-rapidapi-host': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
