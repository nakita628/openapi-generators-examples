import { t, type UnwrapSchema } from 'elysia'
import { MessageReactionEntitySchema } from '../../components/schemas'

export const MessageReactionsModel = {
  GetMessageReactionsQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    message_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetMessageReactionsResponse200: t.Array(MessageReactionEntitySchema),
  PostMessageReactionsBody: t.Form({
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
  GetMessageReactionsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteMessageReactionsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type MessageReactionsModel = {
  [k in keyof typeof MessageReactionsModel]: UnwrapSchema<(typeof MessageReactionsModel)[k]>
}
