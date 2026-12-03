import { t, type UnwrapSchema } from 'elysia'
import { FileOperationSchema, PermissionSchema } from '../../components/schemas'

export const CollectionsImportModel = {
  collectionsImportBody: t.Object({
    attachmentId: t.String({
      format: 'uuid',
      description: 'Identifier for the attachment that contains the file to import.',
    }),
    format: t.Optional(
      t.UnionEnum(['outline-markdown', 'json'], {
        description: 'The format of the file being imported.',
        default: 'outline-markdown',
      }),
    ),
    permission: t.Optional(PermissionSchema),
  }),
  collectionsImportResponse200: t.Object({
    data: t.Optional(t.Object({ fileOperation: t.Optional(FileOperationSchema) })),
  }),
  collectionsImportResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsImportModel = {
  [k in keyof typeof CollectionsImportModel]: UnwrapSchema<(typeof CollectionsImportModel)[k]>
}
