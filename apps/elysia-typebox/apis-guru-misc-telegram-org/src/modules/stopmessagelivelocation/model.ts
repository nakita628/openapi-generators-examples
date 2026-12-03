import { t, type UnwrapSchema } from 'elysia'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../../components/schemas'

export const StopmessagelivelocationModel = {
  postStopMessageLiveLocationBody: t.Object({
    chat_id: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
        description:
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      }),
    ),
    inline_message_id: t.Optional(
      t.String({
        description:
          'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      }),
    ),
    message_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Required if *inline\\_message\\_id* is not specified. Identifier of the message with live location to stop',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
  }),
  postStopMessageLiveLocationResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Union([MessageSchema, t.Boolean({ default: true })]),
  }),
} as const

export type StopmessagelivelocationModel = {
  [k in keyof typeof StopmessagelivelocationModel]: UnwrapSchema<
    (typeof StopmessagelivelocationModel)[k]
  >
}
