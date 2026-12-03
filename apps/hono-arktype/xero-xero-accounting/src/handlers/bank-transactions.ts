import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BankTransactionsSchema, HistoryRecordsSchema } from '../components'

export const bankTransactionsHandler = new Hono()
  .get(
    '/BankTransactions',
    sValidator(
      'query',
      type({
        'where?': 'string',
        'order?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'References?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'xero-tenant-id': 'string',
        'if-modified-since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BankTransactions',
    sValidator(
      'query',
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', BankTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransactions',
    sValidator(
      'query',
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', BankTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransactions/:BankTransactionID',
    sValidator('param', type({ BankTransactionID: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransactions/:BankTransactionID',
    sValidator('param', type({ BankTransactionID: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', BankTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransactions/:BankTransactionID/Attachments',
    sValidator('param', type({ BankTransactionID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransactions/:BankTransactionID/Attachments/:AttachmentID',
    sValidator('param', type({ BankTransactionID: 'string.uuid', AttachmentID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', contenttype: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransactions/:BankTransactionID/Attachments/:FileName',
    sValidator('param', type({ BankTransactionID: 'string.uuid', FileName: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', contenttype: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BankTransactions/:BankTransactionID/Attachments/:FileName',
    sValidator('param', type({ BankTransactionID: 'string.uuid', FileName: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransactions/:BankTransactionID/Attachments/:FileName',
    sValidator('param', type({ BankTransactionID: 'string.uuid', FileName: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransactions/:BankTransactionID/History',
    sValidator('param', type({ BankTransactionID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BankTransactions/:BankTransactionID/History',
    sValidator('param', type({ BankTransactionID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
