import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  FileSchema,
  FileCreateFromInlineSchema,
  FileCreateFromUrlSchema,
  ResourceIdSchema,
} from '../components'

export const filesHandler = new Hono()
  .get(
    '/files',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        expand: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files',
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', Type.Union([FileCreateFromInlineSchema, FileCreateFromUrlSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', FileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:id/download',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        imageSize: Type.Optional(
          Type.String({
            pattern: '^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$',
            examples: ['700x700'],
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:id/download:extension',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
        extension: Type.Union([Type.Literal('.png'), Type.Literal('.jpg'), Type.Literal('.gif')]),
      }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
