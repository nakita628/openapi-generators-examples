import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { FileObjectSchema, UploadObjectSchema, AssociationSchema } from '../components'

export const filesHandler = new Hono()
  .get(
    '/Files',
    tbValidator(
      'query',
      Type.Object({
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: ['50'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: ['2'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('Name'), Type.Literal('Size'), Type.Literal('CreatedDateUTC')], {
            examples: ['CreatedDateUTC'],
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], { examples: ['ASC'] }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Files',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('form', UploadObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Files/:FileId',
    tbValidator(
      'param',
      Type.Object({
        FileId: Type.String({ format: 'uuid', examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Files/:FileId',
    tbValidator(
      'param',
      Type.Object({
        FileId: Type.String({ format: 'uuid', examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', FileObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Files/:FileId',
    tbValidator(
      'param',
      Type.Object({
        FileId: Type.String({ format: 'uuid', examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Files/:FolderId',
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
    tbValidator('form', UploadObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Files/:FileId/Content',
    tbValidator(
      'param',
      Type.Object({
        FileId: Type.String({ format: 'uuid', examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Files/:FileId/Associations',
    tbValidator(
      'param',
      Type.Object({
        FileId: Type.String({ format: 'uuid', examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Files/:FileId/Associations',
    tbValidator(
      'param',
      Type.Object({
        FileId: Type.String({ format: 'uuid', examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AssociationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Files/:FileId/Associations/:ObjectId',
    tbValidator(
      'param',
      Type.Object({
        FileId: Type.String({ format: 'uuid', examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ObjectId: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
