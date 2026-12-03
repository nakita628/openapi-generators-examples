import { t, type UnwrapSchema } from 'elysia'
import {
  InputMediaAudioSchema,
  InputMediaDocumentSchema,
  InputMediaPhotoSchema,
  InputMediaVideoSchema,
  MessageSchema,
} from '../../components/schemas'

export const SendmediagroupModel = {
  postSendMediaGroupBody: t.Form({
    allow_sending_without_reply: t.Optional(
      t.BooleanString({
        description:
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      }),
    ),
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
    disable_notification: t.Optional(
      t.BooleanString({
        description:
          'Sends messages [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      }),
    ),
    media: t.ArrayQuery(
      t.Union([
        InputMediaAudioSchema,
        InputMediaDocumentSchema,
        InputMediaPhotoSchema,
        InputMediaVideoSchema,
      ]),
      {
        description:
          'A JSON-serialized array describing messages to be sent, must include 2-10 items',
      },
    ),
    reply_to_message_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If the messages are a reply, ID of the original message',
      }),
    ),
  }),
  postSendMediaGroupResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Array(MessageSchema),
  }),
} as const

export type SendmediagroupModel = {
  [k in keyof typeof SendmediagroupModel]: UnwrapSchema<(typeof SendmediagroupModel)[k]>
}
