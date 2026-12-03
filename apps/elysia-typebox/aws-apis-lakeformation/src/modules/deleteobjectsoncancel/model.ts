import { t, type UnwrapSchema } from 'elysia'
import { VirtualObjectSchema } from '../../components/schemas'

export const DeleteobjectsoncancelModel = {
  DeleteObjectsOnCancelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteObjectsOnCancelBody: t.Object({
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
      }),
    ),
    DatabaseName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The database that contains the governed table.',
    }),
    TableName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name of the governed table.',
    }),
    TransactionId: t.String({
      pattern: '[\\p{L}\\p{N}\\p{P}]*',
      minLength: 1,
      maxLength: 255,
      description: 'ID of the transaction that the writes occur in.',
    }),
    Objects: t.Array(VirtualObjectSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
    }),
  }),
} as const

export type DeleteobjectsoncancelModel = {
  [k in keyof typeof DeleteobjectsoncancelModel]: UnwrapSchema<
    (typeof DeleteobjectsoncancelModel)[k]
  >
}
