import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LFTagValueSchema } from '../components'

export const updateLfTagHandler = new Hono().post(
  '/UpdateLFTag',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      CatalogId: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 255,
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ),
      TagKey: Type.String({
        pattern: '^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*)$',
        minLength: 1,
        maxLength: 128,
        description: 'The key-name for the LF-tag for which to add or delete values.',
      }),
      TagValuesToDelete: Type.Optional(
        Type.Array(LFTagValueSchema, {
          minItems: 1,
          maxItems: 50,
          description: 'A list of LF-tag values to delete from the LF-tag.',
        }),
      ),
      TagValuesToAdd: Type.Optional(
        Type.Array(LFTagValueSchema, {
          minItems: 1,
          maxItems: 50,
          description: 'A list of LF-tag values to add from the LF-tag.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
