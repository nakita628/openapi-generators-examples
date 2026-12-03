import { t, type UnwrapSchema } from 'elysia'
import { FileOperationSchema } from '../../components/schemas'

export const CollectionsExportAllModel = {
  collectionsExportAllBody: t.Object({
    format: t.Optional(
      t.UnionEnum(['outline-markdown', 'json', 'html', 'okf'], { default: undefined }),
    ),
    includeAttachments: t.Optional(
      t.Boolean({ description: 'Whether to include attachments in the export.', default: true }),
    ),
    includePrivate: t.Optional(
      t.Boolean({
        description: 'Whether to include private collections in the export.',
        default: true,
      }),
    ),
  }),
  collectionsExportAllResponse200: t.Object({
    data: t.Optional(t.Object({ fileOperation: t.Optional(FileOperationSchema) })),
  }),
  collectionsExportAllResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsExportAllModel = {
  [k in keyof typeof CollectionsExportAllModel]: UnwrapSchema<(typeof CollectionsExportAllModel)[k]>
}
