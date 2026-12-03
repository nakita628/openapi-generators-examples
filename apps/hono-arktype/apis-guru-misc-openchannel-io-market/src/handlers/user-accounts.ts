import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userAccountsHandler = new Hono()
  .get(
    '/userAccounts',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userAccounts/:userAccountId',
    sValidator('param', type({ userAccountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userAccounts/:userAccountId',
    sValidator('param', type({ userAccountId: 'string' })),
    sValidator(
      'query',
      type({ userId: 'string', 'email?': 'string', 'name?': 'string', 'customData?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userAccounts/:userAccountId',
    sValidator('param', type({ userAccountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userAccounts/:userAccountId',
    sValidator('param', type({ userAccountId: 'string' })),
    sValidator(
      'query',
      type({ userId: 'string', 'email?': 'string', 'name?': 'string', 'customData?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
