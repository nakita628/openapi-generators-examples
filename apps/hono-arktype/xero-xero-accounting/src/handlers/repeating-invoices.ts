import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { HistoryRecordsSchema, RepeatingInvoicesSchema } from '../components'

export const repeatingInvoicesHandler = new Hono()
  .get(
    '/RepeatingInvoices',
    sValidator('query', type({ 'where?': 'string', 'order?': 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/RepeatingInvoices',
    sValidator(
      'query',
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', RepeatingInvoicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/RepeatingInvoices',
    sValidator(
      'query',
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', RepeatingInvoicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID',
    sValidator('param', type({ RepeatingInvoiceID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/RepeatingInvoices/:RepeatingInvoiceID',
    sValidator('param', type({ RepeatingInvoiceID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', RepeatingInvoicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments',
    sValidator('param', type({ RepeatingInvoiceID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:AttachmentID',
    sValidator('param', type({ RepeatingInvoiceID: 'string.uuid', AttachmentID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', contenttype: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    sValidator('param', type({ RepeatingInvoiceID: 'string.uuid', FileName: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', contenttype: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    sValidator('param', type({ RepeatingInvoiceID: 'string.uuid', FileName: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    sValidator('param', type({ RepeatingInvoiceID: 'string.uuid', FileName: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/History',
    sValidator('param', type({ RepeatingInvoiceID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/RepeatingInvoices/:RepeatingInvoiceID/History',
    sValidator('param', type({ RepeatingInvoiceID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
