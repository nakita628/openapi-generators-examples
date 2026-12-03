import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FolderSchema } from '../components'

export const foldersHandler = new Hono()
  .get(
    '/Folders',
    sValidator(
      'query',
      z.object({
        sort: z
          .enum(['Name', 'Size', 'CreatedDateUTC'])
          .meta({ examples: ['CreatedDateUTC DESC'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Folders',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', FolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Folders/:FolderId',
    sValidator(
      'param',
      z.object({ FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Folders/:FolderId',
    sValidator(
      'param',
      z.object({ FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', FolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Folders/:FolderId',
    sValidator(
      'param',
      z.object({ FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
