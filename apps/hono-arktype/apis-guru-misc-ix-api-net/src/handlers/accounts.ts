import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AccountRequestSchema,
  AccountUpdateSchema,
  AccountUpdatePartialSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'state?': 'string',
        'state__is_not?': 'string',
        'managing_account?': 'string',
        'billable?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'external_ref?': 'string',
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', sValidator('json', AccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/accounts/:id', sValidator('param', type({ id: type('string').describe('') })), (c) => { throw new Error('Not implemented') })
  .put(
    '/accounts/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', AccountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', AccountUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
