import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BlankEnumSchema,
  DocumentSchema,
  DocumentDeleteActionSchema,
  NullEnumSchema,
  SourceEnumSchema,
} from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents/',
    tbValidator(
      'query',
      Type.Object({
        created_at__date: Type.Optional(Type.String({ format: 'date' })),
        created_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        created_at__gt: Type.Optional(Type.String()),
        created_at__gt_or_isnull: Type.Optional(Type.String()),
        created_at__gte: Type.Optional(Type.String()),
        created_at__gte_or_isnull: Type.Optional(Type.String()),
        created_at__lt: Type.Optional(Type.String()),
        created_at__lt_or_isnull: Type.Optional(Type.String()),
        created_at__lte: Type.Optional(Type.String()),
        created_at__lte_or_isnull: Type.Optional(Type.String()),
        created_by: Type.Optional(Type.String({ format: 'uuid' })),
        created_by__in: Type.Optional(Type.String()),
        cursor: Type.Optional(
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
        filename: Type.Optional(Type.String()),
        filename__icontains: Type.Optional(Type.String()),
        filename__iexact: Type.Optional(Type.String()),
        filename__iregex: Type.Optional(Type.String()),
        filename__istartswith: Type.Optional(Type.String()),
        filename__search: Type.Optional(Type.String()),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        mimetype: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
        source: Type.Optional(
          Type.Union([Type.Literal('web'), Type.Literal('mobile'), Type.Literal('integration')]),
        ),
        task: Type.Optional(Type.String()),
        updated_at__date: Type.Optional(Type.String({ format: 'date' })),
        updated_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        updated_at__gt: Type.Optional(Type.String()),
        updated_at__gt_or_isnull: Type.Optional(Type.String()),
        updated_at__gte: Type.Optional(Type.String()),
        updated_at__gte_or_isnull: Type.Optional(Type.String()),
        updated_at__lt: Type.Optional(Type.String()),
        updated_at__lt_or_isnull: Type.Optional(Type.String()),
        updated_at__lte: Type.Optional(Type.String()),
        updated_at__lte_or_isnull: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', DocumentSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.Optional(Type.String({ format: 'uri' })),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        created_by: Type.String({ format: 'uri', readOnly: true }),
        description: Type.Optional(Type.String()),
        external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
        file: Type.String({ format: 'uri', readOnly: true }),
        file_name: Type.String({ readOnly: true }),
        file_upload: Type.Optional(
          Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
        ),
        id: Type.String({ format: 'uuid', readOnly: true }),
        mimetype: Type.String({ readOnly: true }),
        order: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
        source: Type.Optional(
          Type.Union([
            Type.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]),
            Type.Null(),
          ]),
        ),
        task: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
        thumbnail: Type.String({ format: 'uri', readOnly: true }),
        updated_at: Type.String({ format: 'date-time', readOnly: true }),
        url: Type.String({ format: 'uri', readOnly: true }),
        visible_to_client: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        visible_to_worker: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/batch_delete/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', DocumentDeleteActionSchema),
    tbValidator('form', DocumentDeleteActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
