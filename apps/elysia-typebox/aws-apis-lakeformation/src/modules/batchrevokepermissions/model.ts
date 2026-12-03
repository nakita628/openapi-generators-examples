import { t, type UnwrapSchema } from 'elysia'
import { BatchPermissionsRequestEntrySchema } from '../../components/schemas'

export const BatchrevokepermissionsModel = {
  BatchRevokePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchRevokePermissionsBody: t.Object({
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
        'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
    }),
  }),
} as const

export type BatchrevokepermissionsModel = {
  [k in keyof typeof BatchrevokepermissionsModel]: UnwrapSchema<
    (typeof BatchrevokepermissionsModel)[k]
  >
}
