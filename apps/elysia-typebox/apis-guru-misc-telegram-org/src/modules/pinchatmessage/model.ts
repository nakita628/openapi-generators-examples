import { t, type UnwrapSchema } from 'elysia'

export const PinchatmessageModel = {
  postPinChatMessageBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
    disable_notification: t.Optional(
      t.Boolean({
        description:
          'Pass *True*, if it is not necessary to send a notification to all chat members about the new pinned message. Notifications are always disabled in channels and private chats.',
      }),
    ),
    message_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Identifier of a message to pin',
    }),
  }),
  postPinChatMessageResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type PinchatmessageModel = {
  [k in keyof typeof PinchatmessageModel]: UnwrapSchema<(typeof PinchatmessageModel)[k]>
}
