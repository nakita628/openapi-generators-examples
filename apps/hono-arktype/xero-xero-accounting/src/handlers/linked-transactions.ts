import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LinkedTransactionsSchema, LinkedTransactionSchema } from '../components'

export const linkedTransactionsHandler = new Hono()
  .get(
    '/LinkedTransactions',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'LinkedTransactionID?': 'string.uuid',
        'SourceTransactionID?': 'string.uuid',
        'ContactID?': 'string.uuid',
        'Status?': 'string',
        'TargetTransactionID?': 'string.uuid',
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/LinkedTransactions',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', LinkedTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LinkedTransactions/:LinkedTransactionID',
    sValidator('param', type({ LinkedTransactionID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LinkedTransactions/:LinkedTransactionID',
    sValidator('param', type({ LinkedTransactionID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', LinkedTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LinkedTransactions/:LinkedTransactionID',
    sValidator('param', type({ LinkedTransactionID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
