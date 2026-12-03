import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BatchPermissionsRequestEntrySchema } from '../components'

export const batchRevokePermissionsHandler = new Hono().post(
  '/BatchRevokePermissions',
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
      Entries: Type.Array(BatchPermissionsRequestEntrySchema, {
        description:
          'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
