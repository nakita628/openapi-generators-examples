import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FolderSchema } from '../components'

export const foldersHandler = new Hono()
  .get(
    '/Folders',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union([Type.Literal('Name'), Type.Literal('Size'), Type.Literal('CreatedDateUTC')], {
            examples: ['CreatedDateUTC DESC'],
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Folders',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', FolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Folders/:FolderId',
    tbValidator(
      'param',
      Type.Object({
        FolderId: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Folders/:FolderId',
    tbValidator(
      'param',
      Type.Object({
        FolderId: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', FolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Folders/:FolderId',
    tbValidator(
      'param',
      Type.Object({
        FolderId: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
