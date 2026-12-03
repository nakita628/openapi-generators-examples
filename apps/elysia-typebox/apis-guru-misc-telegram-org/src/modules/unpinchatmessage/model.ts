import { t, type UnwrapSchema } from 'elysia'

export const UnpinchatmessageModel = {
  postUnpinChatMessageBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
    message_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Identifier of a message to unpin. If not specified, the most recent pinned message (by sending date) will be unpinned.',
      }),
    ),
  }),
  postUnpinChatMessageResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type UnpinchatmessageModel = {
  [k in keyof typeof UnpinchatmessageModel]: UnwrapSchema<(typeof UnpinchatmessageModel)[k]>
}
