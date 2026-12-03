import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { HistoryRecordsSchema, PurchaseOrdersSchema } from '../components'

export const purchaseOrdersHandler = new Hono()
  .get(
    '/PurchaseOrders',
    sValidator(
      'query',
      z.object({
        Status: z.enum(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED']).exactOptional(),
        DateFrom: z.string().exactOptional(),
        DateTo: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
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
    '/PurchaseOrders',
    sValidator(
      'query',
      z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', PurchaseOrdersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/PurchaseOrders',
    sValidator(
      'query',
      z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', PurchaseOrdersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/pdf',
    sValidator('param', z.object({ PurchaseOrderID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID',
    sValidator('param', z.object({ PurchaseOrderID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/PurchaseOrders/:PurchaseOrderID',
    sValidator('param', z.object({ PurchaseOrderID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', PurchaseOrdersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderNumber',
    sValidator('param', z.object({ PurchaseOrderNumber: z.string() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/History',
    sValidator('param', z.object({ PurchaseOrderID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/PurchaseOrders/:PurchaseOrderID/History',
    sValidator('param', z.object({ PurchaseOrderID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/Attachments',
    sValidator('param', z.object({ PurchaseOrderID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/Attachments/:AttachmentID',
    sValidator('param', z.object({ PurchaseOrderID: z.uuid(), AttachmentID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/Attachments/:FileName',
    sValidator('param', z.object({ PurchaseOrderID: z.uuid(), FileName: z.string() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/PurchaseOrders/:PurchaseOrderID/Attachments/:FileName',
    sValidator('param', z.object({ PurchaseOrderID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/PurchaseOrders/:PurchaseOrderID/Attachments/:FileName',
    sValidator('param', z.object({ PurchaseOrderID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
