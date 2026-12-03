import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateAccountRequestSchema,
  EvaluateAddressRequestSchema,
  UpdateAccountRequestSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'query',
      type({
        'accountId?': 'string',
        'container?': 'string',
        'include?': 'string',
        'providerAccountId?': 'string',
        'requestId?': 'string',
        'status?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', sValidator('json', CreateAccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/accounts/evaluateAddress', sValidator('json', EvaluateAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/historicalBalances',
    sValidator(
      'query',
      type({
        'accountId?': 'string',
        'fromDate?': 'string',
        'includeCF?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'interval?': 'string',
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'toDate?': 'string',
        'top?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    sValidator(
      'param',
      type({
        accountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId',
    sValidator(
      'param',
      type({
        accountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', UpdateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId',
    sValidator(
      'param',
      type({
        accountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
