import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreditNotesSchema, AllocationsSchema, HistoryRecordsSchema } from '../components'

export const creditNotesHandler = new Hono()
  .get(
    '/CreditNotes',
    sValidator(
      'query',
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    '/CreditNotes',
    sValidator(
      'query',
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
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
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', CreditNotesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/CreditNotes',
    sValidator(
      'query',
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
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
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', CreditNotesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/CreditNotes/:CreditNoteID',
    sValidator('param', z.object({ CreditNoteID: z.uuid() })),
    sValidator(
      'query',
      z.object({
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/CreditNotes/:CreditNoteID',
    sValidator('param', z.object({ CreditNoteID: z.uuid() })),
    sValidator(
      'query',
      z.object({
        unitdp: z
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
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', CreditNotesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/CreditNotes/:CreditNoteID/Attachments',
    sValidator('param', z.object({ CreditNoteID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/CreditNotes/:CreditNoteID/Attachments/:AttachmentID',
    sValidator('param', z.object({ CreditNoteID: z.uuid(), AttachmentID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/CreditNotes/:CreditNoteID/Attachments/:FileName',
    sValidator('param', z.object({ CreditNoteID: z.uuid(), FileName: z.string() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/CreditNotes/:CreditNoteID/Attachments/:FileName',
    sValidator('param', z.object({ CreditNoteID: z.uuid(), FileName: z.string() })),
    sValidator('query', z.object({ IncludeOnline: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/CreditNotes/:CreditNoteID/Attachments/:FileName',
    sValidator('param', z.object({ CreditNoteID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/CreditNotes/:CreditNoteID/pdf',
    sValidator('param', z.object({ CreditNoteID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/CreditNotes/:CreditNoteID/Allocations',
    sValidator('param', z.object({ CreditNoteID: z.uuid() })),
    sValidator(
      'query',
      z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', AllocationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/CreditNotes/:CreditNoteID/Allocations/:AllocationID',
    sValidator('param', z.object({ CreditNoteID: z.uuid(), AllocationID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/CreditNotes/:CreditNoteID/History',
    sValidator('param', z.object({ CreditNoteID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/CreditNotes/:CreditNoteID/History',
    sValidator('param', z.object({ CreditNoteID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
