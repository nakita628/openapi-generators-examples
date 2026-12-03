import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { HistoryRecordsSchema, QuotesSchema } from '../components'

export const quotesHandler = new Hono()
  .get(
    '/Quotes',
    sValidator(
      'query',
      z.object({
        DateFrom: z.iso.date().exactOptional(),
        DateTo: z.iso.date().exactOptional(),
        ExpiryDateFrom: z.iso.date().exactOptional(),
        ExpiryDateTo: z.iso.date().exactOptional(),
        ContactID: z.uuid().exactOptional(),
        Status: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order: z.string().exactOptional(),
        QuoteNumber: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xero-tenant-id': z.string(),
        'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Quotes',
    sValidator(
      'query',
      z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', QuotesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Quotes',
    sValidator(
      'query',
      z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', QuotesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Quotes/:QuoteID',
    sValidator('param', z.object({ QuoteID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Quotes/:QuoteID',
    sValidator('param', z.object({ QuoteID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', QuotesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Quotes/:QuoteID/History',
    sValidator('param', z.object({ QuoteID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Quotes/:QuoteID/History',
    sValidator('param', z.object({ QuoteID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Quotes/:QuoteID/pdf',
    sValidator('param', z.object({ QuoteID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Quotes/:QuoteID/Attachments',
    sValidator('param', z.object({ QuoteID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Quotes/:QuoteID/Attachments/:AttachmentID',
    sValidator('param', z.object({ QuoteID: z.uuid(), AttachmentID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Quotes/:QuoteID/Attachments/:FileName',
    sValidator('param', z.object({ QuoteID: z.uuid(), FileName: z.string() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Quotes/:QuoteID/Attachments/:FileName',
    sValidator('param', z.object({ QuoteID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Quotes/:QuoteID/Attachments/:FileName',
    sValidator('param', z.object({ QuoteID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
