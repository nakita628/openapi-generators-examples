import { t, type UnwrapSchema } from 'elysia'
import { SchemasFileResponseSchema } from '../../components/schemas'

export const FilesModel = {
  filesListResponse200: t.Object({
    next: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    previous: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    results: t.Optional(t.Array(SchemasFileResponseSchema)),
  }),
  filesCreateBody: t.Form({
    content: t.File({ description: 'The file content' }),
    filename: t.Optional(t.String({ maxLength: 255, description: 'The filename' })),
    metadata: t.Optional(
      t.Form({}, { description: 'User-provided metadata associated with the file', default: {} }),
    ),
    type: t.Optional(
      t.String({
        description: 'The content / MIME type for the file',
        default: 'application/octet-stream',
      }),
    ),
  }),
  filesGetParams: t.Object({ file_id: t.String() }),
  filesDeleteParams: t.Object({ file_id: t.String() }),
  filesDownloadParams: t.Object({ file_id: t.String() }),
  filesDownloadQuery: t.Object({
    owner: t.String(),
    expiry: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
} as const

export type FilesModel = { [k in keyof typeof FilesModel]: UnwrapSchema<(typeof FilesModel)[k]> }
