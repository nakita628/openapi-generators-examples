import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/v2/list-federations',
    sValidator('header', type({ 'x-rapidapi-key?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/list-markets',
    sValidator('header', type({ 'x-rapidapi-key?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/performance-stats',
    sValidator('header', type({ 'x-rapidapi-key?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/predictions',
    sValidator('header', type({ 'x-rapidapi-key?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/predictions/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
