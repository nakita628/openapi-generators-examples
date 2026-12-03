import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateAnExternalAccountParametersSchema,
  UpdateAnExternalAccountParametersSchema,
} from '../components'

export const externalAccountsHandler = new Hono()
  .get(
    '/external_accounts',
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
        'status.in?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'active' | 'archived'").array(),
          )
          .describe(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/external_accounts',
    sValidator('json', CreateAnExternalAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/external_accounts/:external_account_id',
    sValidator(
      'param',
      type({
        external_account_id: type('string').describe('The identifier of the External Account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/external_accounts/:external_account_id',
    sValidator(
      'param',
      type({ external_account_id: type('string').describe('The external account identifier.') }),
    ),
    sValidator('json', UpdateAnExternalAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
