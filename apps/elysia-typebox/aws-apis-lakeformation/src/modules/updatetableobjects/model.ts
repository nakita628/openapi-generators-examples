import { t, type UnwrapSchema } from 'elysia'
import { WriteOperationSchema } from '../../components/schemas'

export const UpdatetableobjectsModel = {
  UpdateTableObjectsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTableObjectsBody: t.Object({
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
      }),
    ),
    DatabaseName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The database containing the governed table to update.',
    }),
    TableName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The governed table to update.',
    }),
    TransactionId: t.Optional(
      t.String({
        pattern: '[\\p{L}\\p{N}\\p{P}]*',
        minLength: 1,
        maxLength: 255,
        description: 'The transaction at which to do the write.',
      }),
    ),
    WriteOperations: t.Array(WriteOperationSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
    }),
  }),
} as const

export type UpdatetableobjectsModel = {
  [k in keyof typeof UpdatetableobjectsModel]: UnwrapSchema<(typeof UpdatetableobjectsModel)[k]>
}
