import { t, type UnwrapSchema } from 'elysia'
import { FileOperationSchema } from '../../components/schemas'

export const CollectionsExportModel = {
  collectionsExportBody: t.Object({
    format: t.Optional(
      t.UnionEnum(['outline-markdown', 'json', 'html', 'okf'], { default: undefined }),
    ),
    id: t.String({ format: 'uuid' }),
  }),
  collectionsExportResponse200: t.Object({
    data: t.Optional(t.Object({ fileOperation: t.Optional(FileOperationSchema) })),
  }),
  collectionsExportResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsExportModel = {
  [k in keyof typeof CollectionsExportModel]: UnwrapSchema<(typeof CollectionsExportModel)[k]>
}
