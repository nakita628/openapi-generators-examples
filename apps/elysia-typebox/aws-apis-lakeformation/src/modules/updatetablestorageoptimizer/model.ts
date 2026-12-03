import { t, type UnwrapSchema } from 'elysia'
import { StorageOptimizerConfigSchema } from '../../components/schemas'

export const UpdatetablestorageoptimizerModel = {
  UpdateTableStorageOptimizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTableStorageOptimizerBody: t.Object({
    CatalogId: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'The Catalog ID of the table.' }),
    ),
    DatabaseName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'Name of the database where the table is present.',
    }),
    TableName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'Name of the table for which to enable the storage optimizer.',
    }),
    StorageOptimizerConfig: t.Record(t.String(), StorageOptimizerConfigSchema, {
      description: 'Name of the table for which to enable the storage optimizer.',
    }),
  }),
} as const

export type UpdatetablestorageoptimizerModel = {
  [k in keyof typeof UpdatetablestorageoptimizerModel]: UnwrapSchema<
    (typeof UpdatetablestorageoptimizerModel)[k]
  >
}
