import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { HistoryRecordsSchema, ReceiptsSchema } from '../components'

export const receiptsHandler = new Hono()
  .get(
    '/Receipts',
    sValidator(
      'query',
      type({
        'where?': 'string',
        'order?': 'string',
        'unitdp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    '/Receipts',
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
    sValidator('json', ReceiptsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Receipts/:ReceiptID',
    sValidator('param', type({ ReceiptID: 'string.uuid' })),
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
    '/Receipts/:ReceiptID',
    sValidator('param', type({ ReceiptID: 'string.uuid' })),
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
    sValidator('json', ReceiptsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Receipts/:ReceiptID/Attachments',
    sValidator('param', type({ ReceiptID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Receipts/:ReceiptID/Attachments/:AttachmentID',
    sValidator('param', type({ ReceiptID: 'string.uuid', AttachmentID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', contenttype: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Receipts/:ReceiptID/Attachments/:FileName',
    sValidator('param', type({ ReceiptID: 'string.uuid', FileName: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', contenttype: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Receipts/:ReceiptID/Attachments/:FileName',
    sValidator('param', type({ ReceiptID: 'string.uuid', FileName: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Receipts/:ReceiptID/Attachments/:FileName',
    sValidator('param', type({ ReceiptID: 'string.uuid', FileName: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Receipts/:ReceiptID/History',
    sValidator('param', type({ ReceiptID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Receipts/:ReceiptID/History',
    sValidator('param', type({ ReceiptID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
