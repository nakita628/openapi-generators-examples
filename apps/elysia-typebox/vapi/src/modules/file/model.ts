import { t, type UnwrapSchema } from 'elysia'
import { FileSchema } from '../../components/schemas'

export const FileModel = {
  FileController_findAllQuery: t.Object({
    purpose: t.Optional(
      t.UnionEnum(['assistant', 'composer-attachment', 'knowledge-base-v2'], {
        default: undefined,
      }),
    ),
  }),
  FileController_findAllResponse200: t.Array(FileSchema),
  FileController_createBody: t.Form({
    file: t.File({ description: 'The file to upload.' }),
    purpose: t.Optional(
      t.UnionEnum(['assistant', 'composer-attachment', 'knowledge-base-v2'], {
        description: 'Optional product flow that owns the uploaded file.',
        default: undefined,
      }),
    ),
    metadata: t.Optional(
      t.String({
        maxLength: 4096,
        description: 'Optional JSON-encoded metadata for multipart uploads.',
      }),
    ),
  }),
  FileController_findOneParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  FileController_removeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  FileController_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type FileModel = { [k in keyof typeof FileModel]: UnwrapSchema<(typeof FileModel)[k]> }
