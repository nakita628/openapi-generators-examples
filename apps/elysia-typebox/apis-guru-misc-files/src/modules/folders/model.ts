import { t, type UnwrapSchema } from 'elysia'
import { FileEntitySchema } from '../../components/schemas'

export const FoldersModel = {
  FolderListForPathParams: t.Object({ path: t.String() }),
  FolderListForPathQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    preview_size: t.Optional(t.String()),
    search: t.Optional(t.String()),
    search_all: t.Optional(t.Boolean()),
    with_previews: t.Optional(t.Boolean()),
    with_priority_color: t.Optional(t.Boolean()),
  }),
  FolderListForPathResponse200: t.Array(FileEntitySchema),
  PostFoldersPathParams: t.Object({ path: t.String() }),
  PostFoldersPathBody: t.Form({
    mkdir_parents: t.Optional(
      t.BooleanString({ description: 'Create parent directories if they do not exist?' }),
    ),
    provided_mtime: t.Optional(t.Date({ description: 'User provided modification time.' })),
  }),
} as const

export type FoldersModel = {
  [k in keyof typeof FoldersModel]: UnwrapSchema<(typeof FoldersModel)[k]>
}
