import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AccountsSchema, AccountSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/Accounts',
    tbValidator(
      'query',
      Type.Object({ where: Type.Optional(Type.String()), order: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Accounts',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID',
    tbValidator('param', Type.Object({ AccountID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Accounts/:AccountID',
    tbValidator('param', Type.Object({ AccountID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AccountsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Accounts/:AccountID',
    tbValidator('param', Type.Object({ AccountID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID/Attachments',
    tbValidator('param', Type.Object({ AccountID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID/Attachments/:AttachmentID',
    tbValidator(
      'param',
      Type.Object({
        AccountID: Type.String({ format: 'uuid' }),
        AttachmentID: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'xero-tenant-id': Type.String(), contenttype: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID/Attachments/:FileName',
    tbValidator(
      'param',
      Type.Object({ AccountID: Type.String({ format: 'uuid' }), FileName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'xero-tenant-id': Type.String(), contenttype: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Accounts/:AccountID/Attachments/:FileName',
    tbValidator(
      'param',
      Type.Object({ AccountID: Type.String({ format: 'uuid' }), FileName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Accounts/:AccountID/Attachments/:FileName',
    tbValidator(
      'param',
      Type.Object({ AccountID: Type.String({ format: 'uuid' }), FileName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
