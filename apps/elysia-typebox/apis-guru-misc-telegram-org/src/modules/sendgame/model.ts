import { t, type UnwrapSchema } from 'elysia'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../../components/schemas'

export const SendgameModel = {
  postSendGameBody: t.Object({
    allow_sending_without_reply: t.Optional(
      t.Boolean({
        description:
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      }),
    ),
    chat_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Unique identifier for the target chat',
    }),
    disable_notification: t.Optional(
      t.Boolean({
        description:
          'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      }),
    ),
    game_short_name: t.String({
      description:
        'Short name of the game, serves as the unique identifier for the game. Set up your games via [Botfather](https://t.me/botfather).',
    }),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    reply_to_message_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If the message is a reply, ID of the original message',
      }),
    ),
  }),
  postSendGameResponse200: t.Object({ ok: t.Boolean({ default: true }), result: MessageSchema }),
} as const

export type SendgameModel = {
  [k in keyof typeof SendgameModel]: UnwrapSchema<(typeof SendgameModel)[k]>
}
