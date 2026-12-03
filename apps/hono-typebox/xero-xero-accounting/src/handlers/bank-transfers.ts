import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BankTransfersSchema,
  BankTransferDeleteByUrlParamSchema,
  BankTransfersDeleteSchema,
  HistoryRecordsSchema,
} from '../components'

export const bankTransfersHandler = new Hono()
  .get(
    '/BankTransfers',
    tbValidator(
      'query',
      Type.Object({
        where: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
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
    '/BankTransfers',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BankTransfersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransfers',
    tbValidator(
      'query',
      Type.Object({
        summarizeErrors: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BankTransfersDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransfers/:BankTransferID',
    tbValidator('param', Type.Object({ BankTransferID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransfers/:BankTransferID',
    tbValidator('param', Type.Object({ BankTransferID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BankTransferDeleteByUrlParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransfers/:BankTransferID/Attachments',
    tbValidator('param', Type.Object({ BankTransferID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransfers/:BankTransferID/Attachments/:AttachmentID',
    tbValidator(
      'param',
      Type.Object({
        BankTransferID: Type.String({ format: 'uuid' }),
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
    '/BankTransfers/:BankTransferID/Attachments/:FileName',
    tbValidator(
      'param',
      Type.Object({ BankTransferID: Type.String({ format: 'uuid' }), FileName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'xero-tenant-id': Type.String(), contenttype: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BankTransfers/:BankTransferID/Attachments/:FileName',
    tbValidator(
      'param',
      Type.Object({ BankTransferID: Type.String({ format: 'uuid' }), FileName: Type.String() }),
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
    '/BankTransfers/:BankTransferID/Attachments/:FileName',
    tbValidator(
      'param',
      Type.Object({ BankTransferID: Type.String({ format: 'uuid' }), FileName: Type.String() }),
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
  .get(
    '/BankTransfers/:BankTransferID/History',
    tbValidator('param', Type.Object({ BankTransferID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BankTransfers/:BankTransferID/History',
    tbValidator('param', Type.Object({ BankTransferID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
