import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TransactionStatusEnumSchema,
  UpdateTransactionCategoryRequestSchema,
  UpdateTransactionTagsRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      type({
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[status]?': TransactionStatusEnumSchema,
        'filter[since]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter[until]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter[category]?': 'string',
        'filter[tag]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/transactions/:transactionId/relationships/category',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator('json', UpdateTransactionCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transactionId/relationships/tags',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator('json', UpdateTransactionTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:transactionId/relationships/tags',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator('json', UpdateTransactionTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
