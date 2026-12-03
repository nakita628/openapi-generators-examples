import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scopesHandler = new Hono()
  .get('/scopes', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/scopes/requests',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scopes/requests/:request_id',
    sValidator('param', type({ request_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scopes/requests/:request_id/approve',
    sValidator('param', type({ request_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
