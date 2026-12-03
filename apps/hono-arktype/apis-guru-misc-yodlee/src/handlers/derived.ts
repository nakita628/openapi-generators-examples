import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const derivedHandler = new Hono()
  .get(
    '/derived/holdingSummary',
    sValidator(
      'query',
      type({ 'accountIds?': 'string', 'classificationType?': 'string', 'include?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/derived/networth',
    sValidator(
      'query',
      type({
        'accountIds?': 'string',
        'container?': 'string',
        'fromDate?': 'string',
        'include?': 'string',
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
    '/derived/transactionSummary',
    sValidator(
      'query',
      type({
        'accountId?': 'string',
        'categoryId?': 'string',
        'categoryType?': 'string',
        'fromDate?': 'string',
        groupBy: 'string',
        'include?': 'string',
        'includeUserCategory?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'interval?': 'string',
        'toDate?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
