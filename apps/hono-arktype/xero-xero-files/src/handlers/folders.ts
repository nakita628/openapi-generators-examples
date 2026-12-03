import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FolderSchema } from '../components'

export const foldersHandler = new Hono()
  .get(
    '/Folders',
    sValidator('query', type({ 'sort?': "'Name' | 'Size' | 'CreatedDateUTC'" })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Folders',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', FolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Folders/:FolderId',
    sValidator('param', type({ FolderId: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Folders/:FolderId',
    sValidator('param', type({ FolderId: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', FolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Folders/:FolderId',
    sValidator('param', type({ FolderId: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
