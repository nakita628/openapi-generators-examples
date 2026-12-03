import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateAnAccountNumberParametersSchema,
  UpdateAnAccountNumberParametersSchema,
} from '../components'

export const accountNumbersHandler = new Hono()
  .get(
    '/account_numbers',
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
        'status?': type("'active' | 'disabled' | 'canceled'").describe(
          'The status to retrieve Account Numbers for.',
        ),
        'account_id?': type('string').describe(
          'Filter Account Numbers to those belonging to the specified Account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account_numbers', sValidator('json', CreateAnAccountNumberParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account_numbers/:account_number_id',
    sValidator(
      'param',
      type({
        account_number_id: type('string').describe(
          'The identifier of the Account Number to retrieve.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account_numbers/:account_number_id',
    sValidator(
      'param',
      type({ account_number_id: type('string').describe('The identifier of the Account Number.') }),
    ),
    sValidator('json', UpdateAnAccountNumberParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
