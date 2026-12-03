import { t, type UnwrapSchema } from 'elysia'
import { FileCommentEntitySchema } from '../../components/schemas'

export const FileCommentsModel = {
  PostFileCommentsBody: t.Form({
    body: t.String({ description: 'Comment body.' }),
    path: t.String({ description: 'File path.' }),
  }),
  FileCommentListForPathParams: t.Object({ path: t.String() }),
  FileCommentListForPathQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  FileCommentListForPathResponse200: t.Array(FileCommentEntitySchema),
  DeleteFileCommentsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchFileCommentsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchFileCommentsIdBody: t.Form({ body: t.String({ description: 'Comment body.' }) }),
} as const

export type FileCommentsModel = {
  [k in keyof typeof FileCommentsModel]: UnwrapSchema<(typeof FileCommentsModel)[k]>
}
