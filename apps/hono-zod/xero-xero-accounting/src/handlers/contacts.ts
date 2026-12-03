import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ContactsSchema, HistoryRecordsSchema } from '../components'

export const contactsHandler = new Hono()
  .get(
    '/Contacts',
    sValidator(
      'query',
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        IDs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        includeArchived: z.stringbool().exactOptional(),
        summaryOnly: z.stringbool().default(false).exactOptional(),
        searchTerm: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    '/Contacts',
    sValidator(
      'query',
      z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ContactsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Contacts',
    sValidator(
      'query',
      z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ContactsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Contacts/:ContactNumber',
    sValidator('param', z.object({ ContactNumber: z.string() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Contacts/:ContactID',
    sValidator('param', z.object({ ContactID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Contacts/:ContactID',
    sValidator('param', z.object({ ContactID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ContactsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Contacts/:ContactID/Attachments',
    sValidator('param', z.object({ ContactID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Contacts/:ContactID/Attachments/:AttachmentID',
    sValidator('param', z.object({ ContactID: z.uuid(), AttachmentID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Contacts/:ContactID/Attachments/:FileName',
    sValidator('param', z.object({ ContactID: z.uuid(), FileName: z.string() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Contacts/:ContactID/Attachments/:FileName',
    sValidator('param', z.object({ ContactID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Contacts/:ContactID/Attachments/:FileName',
    sValidator('param', z.object({ ContactID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Contacts/:ContactID/CISSettings',
    sValidator('param', z.object({ ContactID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Contacts/:ContactID/History',
    sValidator('param', z.object({ ContactID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Contacts/:ContactID/History',
    sValidator('param', z.object({ ContactID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
