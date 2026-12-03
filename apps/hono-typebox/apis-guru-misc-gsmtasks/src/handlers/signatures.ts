import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BlankEnumSchema,
  LocationTypeEnumSchema,
  NestedContactSchema,
  NullEnumSchema,
  SignatureSchema,
  SignatureDeleteActionSchema,
  SourceEnumSchema,
} from '../components'

export const signaturesHandler = new Hono()
  .get(
    '/signatures/',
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
    '/signatures/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', SignatureSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.Optional(Type.String({ format: 'uri' })),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        created_by: Type.String({ format: 'uri', readOnly: true }),
        documents: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
        file: Type.String({ format: 'uri', readOnly: true }),
        file_name: Type.String({ readOnly: true }),
        file_upload: Type.String({ format: 'uri', writeOnly: true }),
        id: Type.String({ format: 'uuid', readOnly: true }),
        location: Type.Optional(
          Type.Union([
            Type.Object({
              coordinates: Type.Array(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                { minItems: 2, maxItems: 2 },
              ),
              type: LocationTypeEnumSchema,
            }),
            Type.Null(),
          ]),
        ),
        mimetype: Type.String({ readOnly: true }),
        signer: NestedContactSchema,
        source: Type.Optional(
          Type.Union([
            Type.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]),
            Type.Null(),
          ]),
        ),
        task: Type.String({ format: 'uri' }),
        thumbnail: Type.String({ format: 'uri', readOnly: true }),
        updated_at: Type.String({ format: 'date-time', readOnly: true }),
        url: Type.String({ format: 'uri', readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signatures/batch_delete/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', SignatureDeleteActionSchema),
    tbValidator('form', SignatureDeleteActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signatures/:id/',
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
    '/signatures/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
