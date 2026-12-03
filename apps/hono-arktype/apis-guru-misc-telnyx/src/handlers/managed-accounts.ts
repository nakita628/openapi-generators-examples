import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateManagedAccountRequestSchema } from '../components'

export const managedAccountsHandler = new Hono()
  .get(
    '/managed_accounts',
    sValidator(
      'query',
      type({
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
        'filter[email][contains]?': 'string',
        'filter[email][eq]?': 'string',
        'sort?': "'created_at' | 'email'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/managed_accounts', sValidator('json', CreateManagedAccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/managed_accounts/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/managed_accounts/:id/actions/disable',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed_accounts/:id/actions/enable',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
