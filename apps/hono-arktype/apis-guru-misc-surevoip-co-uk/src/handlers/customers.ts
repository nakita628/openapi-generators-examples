import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const customersHandler = new Hono()
  .get('/customers', (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/:account',
    sValidator(
      'param',
      type({
        account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements',
    sValidator(
      'param',
      type({
        account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements/:announcement_id',
    sValidator('param', type({ announcement_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/customers/:account/announcements/:announcement_id', (c) => { throw new Error('Not implemented') })
