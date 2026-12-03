import { t, type UnwrapSchema } from 'elysia'

export const FileCommentReactionsModel = {
  PostFileCommentReactionsBody: t.Form({
    emoji: t.String({ description: 'Emoji to react with.' }),
    file_comment_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'ID of file comment to attach reaction to.',
    }),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      }),
    ),
  }),
  DeleteFileCommentReactionsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type FileCommentReactionsModel = {
  [k in keyof typeof FileCommentReactionsModel]: UnwrapSchema<(typeof FileCommentReactionsModel)[k]>
}
