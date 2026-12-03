import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { HistoryRecordsSchema, ManualJournalsSchema } from '../components'

export const manualJournalsHandler = new Hono()
  .get(
    '/ManualJournals',
    tbValidator(
      'query',
      Type.Object({
        where: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/ManualJournals',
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
    tbValidator('json', ManualJournalsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ManualJournals',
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
    tbValidator('json', ManualJournalsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ManualJournals/:ManualJournalID',
    tbValidator('param', Type.Object({ ManualJournalID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ManualJournals/:ManualJournalID',
    tbValidator('param', Type.Object({ ManualJournalID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ManualJournalsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ManualJournals/:ManualJournalID/Attachments',
    tbValidator('param', Type.Object({ ManualJournalID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ManualJournals/:ManualJournalID/Attachments/:AttachmentID',
    tbValidator(
      'param',
      Type.Object({
        ManualJournalID: Type.String({ format: 'uuid' }),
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
    '/ManualJournals/:ManualJournalID/Attachments/:FileName',
    tbValidator(
      'param',
      Type.Object({ ManualJournalID: Type.String({ format: 'uuid' }), FileName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'xero-tenant-id': Type.String(), contenttype: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ManualJournals/:ManualJournalID/Attachments/:FileName',
    tbValidator(
      'param',
      Type.Object({ ManualJournalID: Type.String({ format: 'uuid' }), FileName: Type.String() }),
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
    '/ManualJournals/:ManualJournalID/Attachments/:FileName',
    tbValidator(
      'param',
      Type.Object({ ManualJournalID: Type.String({ format: 'uuid' }), FileName: Type.String() }),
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
    '/ManualJournals/:ManualJournalID/History',
    tbValidator('param', Type.Object({ ManualJournalID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ManualJournals/:ManualJournalID/History',
    tbValidator('param', Type.Object({ ManualJournalID: Type.String({ format: 'uuid' }) })),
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
