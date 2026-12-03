import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accountTypesHandler = new Hono()
  .get('/account_types', sValidator('query', type({ 'expand?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/account_types/:id_account_type',
    sValidator(
      'param',
      type({
        id_account_type: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
