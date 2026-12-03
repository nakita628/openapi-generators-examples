import { t, type UnwrapSchema } from 'elysia'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../../components/schemas'

export const SendcontactModel = {
  postSendContactBody: t.Object({
    allow_sending_without_reply: t.Optional(
      t.Boolean({
        description:
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      }),
    ),
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
    disable_notification: t.Optional(
      t.Boolean({
        description:
          'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      }),
    ),
    first_name: t.String({ description: "Contact's first name" }),
    last_name: t.Optional(t.String({ description: "Contact's last name" })),
    phone_number: t.String({ description: "Contact's phone number" }),
    reply_markup: t.Optional(
      t.Union(
        [
          InlineKeyboardMarkupSchema,
          ReplyKeyboardMarkupSchema,
          ReplyKeyboardRemoveSchema,
          ForceReplySchema,
        ],
        {
          description:
            'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove keyboard or to force a reply from the user.',
        },
      ),
    ),
    reply_to_message_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If the message is a reply, ID of the original message',
      }),
    ),
    vcard: t.Optional(
      t.String({
        description:
          'Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
      }),
    ),
  }),
  postSendContactResponse200: t.Object({ ok: t.Boolean({ default: true }), result: MessageSchema }),
} as const

export type SendcontactModel = {
  [k in keyof typeof SendcontactModel]: UnwrapSchema<(typeof SendcontactModel)[k]>
}
