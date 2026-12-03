import { t, type UnwrapSchema } from 'elysia'
import { MessageCommentReactionEntitySchema } from '../../components/schemas'

export const MessageCommentReactionsModel = {
  GetMessageCommentReactionsQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    message_comment_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetMessageCommentReactionsResponse200: t.Array(MessageCommentReactionEntitySchema),
  PostMessageCommentReactionsBody: t.Form({
    emoji: t.String({ description: 'Emoji to react with.' }),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      }),
    ),
  }),
  GetMessageCommentReactionsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteMessageCommentReactionsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type MessageCommentReactionsModel = {
  [k in keyof typeof MessageCommentReactionsModel]: UnwrapSchema<
    (typeof MessageCommentReactionsModel)[k]
  >
}
