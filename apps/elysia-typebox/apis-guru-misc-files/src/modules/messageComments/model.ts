import { t, type UnwrapSchema } from 'elysia'
import { MessageCommentEntitySchema } from '../../components/schemas'

export const MessageCommentsModel = {
  GetMessageCommentsQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    message_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetMessageCommentsResponse200: t.Array(MessageCommentEntitySchema),
  PostMessageCommentsBody: t.Form({
    body: t.String({ description: 'Comment body.' }),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      }),
    ),
  }),
  GetMessageCommentsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteMessageCommentsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchMessageCommentsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchMessageCommentsIdBody: t.Form({ body: t.String({ description: 'Comment body.' }) }),
} as const

export type MessageCommentsModel = {
  [k in keyof typeof MessageCommentsModel]: UnwrapSchema<(typeof MessageCommentsModel)[k]>
}
