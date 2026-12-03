import { t, type UnwrapSchema } from 'elysia'
import { BatchPermissionsRequestEntrySchema } from '../../components/schemas'

export const BatchgrantpermissionsModel = {
  BatchGrantPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGrantPermissionsBody: t.Object({
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
      }),
    ),
    Entries: t.Array(BatchPermissionsRequestEntrySchema, {
      description:
        'A list of up to 20 entries for resource permissions to be granted by batch operation to the principal.',
    }),
  }),
} as const

export type BatchgrantpermissionsModel = {
  [k in keyof typeof BatchgrantpermissionsModel]: UnwrapSchema<
    (typeof BatchgrantpermissionsModel)[k]
  >
}
