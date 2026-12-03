import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const portoutsHandler = new Hono()
  .get(
    '/portouts',
    sValidator(
      'query',
      type({
        'filter[carrier_name]?': 'string',
        'filter[spid]?': 'string',
        'filter[status]?':
          "'pending' | 'authorized' | 'ported' | 'rejected' | 'rejected-pending' | 'canceled'",
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/portouts/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/portouts/:id/comments', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/portouts/:id/comments',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({ 'body?': type('string').describe('Comment to post on this portout request') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/portouts/:id/:status',
    sValidator('param', type({ id: 'string.uuid', status: "'authorized' | 'rejected'" })),
    (c) => { throw new Error('Not implemented') },
  )
