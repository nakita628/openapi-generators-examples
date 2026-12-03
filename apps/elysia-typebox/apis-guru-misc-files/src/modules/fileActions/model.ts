import { t, type UnwrapSchema } from 'elysia'
import { FileUploadPartEntitySchema } from '../../components/schemas'

export const FileActionsModel = {
  FileActionBeginUploadParams: t.Object({ path: t.String() }),
  FileActionBeginUploadBody: t.Form({
    mkdir_parents: t.Optional(
      t.BooleanString({ description: 'Create parent directories if they do not exist?' }),
    ),
    part: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Part if uploading a part.',
      }),
    ),
    parts: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How many parts to fetch?',
      }),
    ),
    ref: t.Optional(t.String()),
    restart: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'File byte offset to restart from.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Total bytes of file being uploaded (include bytes being retained if appending/restarting).',
      }),
    ),
    with_rename: t.Optional(
      t.BooleanString({ description: 'Allow file rename instead of overwrite?' }),
    ),
  }),
  FileActionBeginUploadResponse200: t.Array(FileUploadPartEntitySchema),
  FileActionCopyParams: t.Object({ path: t.String() }),
  FileActionCopyBody: t.Form({
    destination: t.String({ description: 'Copy destination path.' }),
    structure: t.Optional(t.BooleanString({ description: 'Copy structure only?' })),
  }),
  FileActionFindParams: t.Object({ path: t.String() }),
  FileActionFindQuery: t.Object({
    preview_size: t.Optional(t.String()),
    with_previews: t.Optional(t.Boolean()),
    with_priority_color: t.Optional(t.Boolean()),
  }),
  FileActionMoveParams: t.Object({ path: t.String() }),
  FileActionMoveBody: t.Form({ destination: t.String({ description: 'Move destination path.' }) }),
} as const

export type FileActionsModel = {
  [k in keyof typeof FileActionsModel]: UnwrapSchema<(typeof FileActionsModel)[k]>
}
