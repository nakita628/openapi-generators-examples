import { t, type UnwrapSchema } from 'elysia'
import { FileOperationSchema } from '../../components/schemas'

export const RevisionsExportModel = {
  revisionsExportBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the revision.' }),
  }),
  revisionsExportResponse200: t.Object({
    data: t.Optional(t.Object({ fileOperation: t.Optional(FileOperationSchema) })),
  }),
  revisionsExportResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type RevisionsExportModel = {
  [k in keyof typeof RevisionsExportModel]: UnwrapSchema<(typeof RevisionsExportModel)[k]>
}
