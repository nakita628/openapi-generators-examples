import { t, type UnwrapSchema } from 'elysia'
import { FileOperationSchema } from '../../components/schemas'

export const FileoperationsInfoModel = {
  fileOperationsInfoBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the file operation.' }),
  }),
  fileOperationsInfoResponse200: t.Object({ data: t.Optional(FileOperationSchema) }),
  fileOperationsInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type FileoperationsInfoModel = {
  [k in keyof typeof FileoperationsInfoModel]: UnwrapSchema<(typeof FileoperationsInfoModel)[k]>
}
