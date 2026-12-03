import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { HistoryRecordsSchema, RepeatingInvoicesSchema } from '../components'

export const repeatingInvoicesHandler = new Hono()
  .get(
    '/RepeatingInvoices',
    sValidator(
      'query',
      z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/RepeatingInvoices',
    sValidator(
      'query',
      z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', RepeatingInvoicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/RepeatingInvoices',
    sValidator(
      'query',
      z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', RepeatingInvoicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID',
    sValidator('param', z.object({ RepeatingInvoiceID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/RepeatingInvoices/:RepeatingInvoiceID',
    sValidator('param', z.object({ RepeatingInvoiceID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', RepeatingInvoicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments',
    sValidator('param', z.object({ RepeatingInvoiceID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:AttachmentID',
    sValidator('param', z.object({ RepeatingInvoiceID: z.uuid(), AttachmentID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    sValidator('param', z.object({ RepeatingInvoiceID: z.uuid(), FileName: z.string() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    sValidator('param', z.object({ RepeatingInvoiceID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    sValidator('param', z.object({ RepeatingInvoiceID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/History',
    sValidator('param', z.object({ RepeatingInvoiceID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/RepeatingInvoices/:RepeatingInvoiceID/History',
    sValidator('param', z.object({ RepeatingInvoiceID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
