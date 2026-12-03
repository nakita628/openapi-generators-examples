import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BlobSchema, IdReadOnlySchema, TimeCreatedSchema, TimeUpdatedSchema } from '../components'

export const blobsHandler = new Hono()
  .get(
    '/blobs',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ format: 'date-time' })),
        after_id: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        before_id: Type.Optional(Type.String()),
        from: Type.Optional(Type.String()),
        from_id: Type.Optional(Type.String()),
        id_only: Type.Optional(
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        populate: Type.Optional(Type.String()),
        results_only: Type.Optional(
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
        select: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String({ default: '-id' })),
        until: Type.Optional(Type.String()),
        until_id: Type.Optional(Type.String()),
        timeout_s: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(IdReadOnlySchema),
        time_created: Type.Optional(TimeCreatedSchema),
        time_updated: Type.Optional(TimeUpdatedSchema),
        hash: Type.Optional(Type.String()),
        blob_key: Type.Optional(Type.String()),
        content_type: Type.Optional(Type.String()),
        filename: Type.Optional(Type.String()),
        time_last_accessed: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/blobs', tbValidator('json', BlobSchema), (c) => { throw new Error('Not implemented') })
  .get('/blobs/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/blobs/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/blobs/:id/download/:filename',
    tbValidator('param', Type.Object({ id: Type.String(), filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/blobs/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('form', Type.Object({ file: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
