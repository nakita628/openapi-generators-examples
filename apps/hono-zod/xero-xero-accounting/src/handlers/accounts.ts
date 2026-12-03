import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountsSchema, AccountSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/Accounts',
    sValidator(
      'query',
      z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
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
    '/Accounts',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', AccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID',
    sValidator('param', z.object({ AccountID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Accounts/:AccountID',
    sValidator('param', z.object({ AccountID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', AccountsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Accounts/:AccountID',
    sValidator('param', z.object({ AccountID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID/Attachments',
    sValidator('param', z.object({ AccountID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID/Attachments/:AttachmentID',
    sValidator('param', z.object({ AccountID: z.uuid(), AttachmentID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID/Attachments/:FileName',
    sValidator('param', z.object({ AccountID: z.uuid(), FileName: z.string() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Accounts/:AccountID/Attachments/:FileName',
    sValidator('param', z.object({ AccountID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Accounts/:AccountID/Attachments/:FileName',
    sValidator('param', z.object({ AccountID: z.uuid(), FileName: z.string() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
