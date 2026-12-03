import { t, type UnwrapSchema } from 'elysia'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../../components/schemas'

export const SendstickerModel = {
  postSendStickerBody: t.Form({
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
          'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      }),
    ),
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
            'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
        },
      ),
    ),
    reply_to_message_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If the message is a reply, ID of the original message',
      }),
    ),
    sticker: t.Union([t.Unknown(), t.String()], {
      description:
        'Sticker to send. Pass a file\\_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a .WEBP file from the Internet, or upload a new one using multipart/form-data. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
  }),
  postSendStickerResponse200: t.Object({ ok: t.Boolean({ default: true }), result: MessageSchema }),
} as const

export type SendstickerModel = {
  [k in keyof typeof SendstickerModel]: UnwrapSchema<(typeof SendstickerModel)[k]>
}
