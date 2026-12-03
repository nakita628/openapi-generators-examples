import { t, type UnwrapSchema } from 'elysia'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  MessageEntitySchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../../components/schemas'

export const SendvoiceModel = {
  postSendVoiceBody: t.Form({
    allow_sending_without_reply: t.Optional(
      t.BooleanString({
        description:
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      }),
    ),
    caption: t.Optional(
      t.String({ description: 'Voice message caption, 0-1024 characters after entities parsing' }),
    ),
    caption_entities: t.Optional(
      t.ArrayQuery(MessageEntitySchema, {
        description:
          'List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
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
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Duration of the voice message in seconds',
      }),
    ),
    parse_mode: t.Optional(
      t.String({
        description:
          'Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
    voice: t.Union([t.Unknown(), t.String()], {
      description:
        'Audio file to send. Pass a file\\_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
  }),
  postSendVoiceResponse200: t.Object({ ok: t.Boolean({ default: true }), result: MessageSchema }),
} as const

export type SendvoiceModel = {
  [k in keyof typeof SendvoiceModel]: UnwrapSchema<(typeof SendvoiceModel)[k]>
}
