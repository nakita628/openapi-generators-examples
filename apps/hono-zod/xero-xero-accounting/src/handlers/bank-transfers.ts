import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BankTransfersSchema,
  BankTransferDeleteByUrlParamSchema,
  BankTransfersDeleteSchema,
  HistoryRecordsSchema,
} from '../components'

export const bankTransfersHandler = new Hono()
  .get(
    '/BankTransfers',
    sValidator(
      'query',
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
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
    '/BankTransfers',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', BankTransfersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransfers',
    sValidator(
      'query',
      z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', BankTransfersDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransfers/:BankTransferID',
    sValidator('param', z.object({ BankTransferID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransfers/:BankTransferID',
    sValidator('param', z.object({ BankTransferID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', BankTransferDeleteByUrlParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransfers/:BankTransferID/Attachments',
    sValidator('param', z.object({ BankTransferID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransfers/:BankTransferID/Attachments/:AttachmentID',
    sValidator('param', z.object({ BankTransferID: z.uuid(), AttachmentID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransfers/:BankTransferID/Attachments/:FileName',
    sValidator('param', z.object({ BankTransferID: z.uuid(), FileName: z.string() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BankTransfers/:BankTransferID/Attachments/:FileName',
    sValidator('param', z.object({ BankTransferID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransfers/:BankTransferID/Attachments/:FileName',
    sValidator('param', z.object({ BankTransferID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransfers/:BankTransferID/History',
    sValidator('param', z.object({ BankTransferID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BankTransfers/:BankTransferID/History',
    sValidator('param', z.object({ BankTransferID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
