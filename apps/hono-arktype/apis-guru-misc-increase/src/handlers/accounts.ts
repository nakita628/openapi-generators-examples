import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAnAccountParametersSchema, UpdateAnAccountParametersSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        'entity_id?': type('string').describe(
          'Filter Accounts for those belonging to the specified Entity.',
        ),
        'status?': type("'open' | 'closed'").describe(
          'Filter Accounts for those with the specified status.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', sValidator('json', CreateAnAccountParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:account_id',
    sValidator(
      'param',
      type({ account_id: type('string').describe('The identifier of the Account to retrieve.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id',
    sValidator(
      'param',
      type({ account_id: type('string').describe('The identifier of the Account to update.') }),
    ),
    sValidator('json', UpdateAnAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/close',
    sValidator(
      'param',
      type({ account_id: type('string').describe('The identifier of the Account to close.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
