import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const catchementAreasHandler = new Hono()
  .get(
    '/catchement_areas',
    sValidator('header', type({ 'accept?': 'string', 'accept-language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catchement_areas/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'accept?': 'string', 'accept-language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
