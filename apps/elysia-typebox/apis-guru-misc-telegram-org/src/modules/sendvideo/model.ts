import { t, type UnwrapSchema } from 'elysia'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  MessageEntitySchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../../components/schemas'

export const SendvideoModel = {
  postSendVideoBody: t.Form({
    allow_sending_without_reply: t.Optional(
      t.BooleanString({
        description:
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      }),
    ),
    caption: t.Optional(
      t.String({
        description:
          'Video caption (may also be used when resending videos by *file\\_id*), 0-1024 characters after entities parsing',
      }),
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
      t.Integer({ maximum: 9007199254740991, description: 'Duration of sent video in seconds' }),
    ),
    height: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Video height' })),
    parse_mode: t.Optional(
      t.String({
        description:
          'Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
    supports_streaming: t.Optional(
      t.BooleanString({
        description: 'Pass *True*, if the uploaded video is suitable for streaming',
      }),
    ),
    thumb: t.Optional(
      t.Union([t.Unknown(), t.String()], {
        description:
          "Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      }),
    ),
    video: t.Union([t.Unknown(), t.String()], {
      description:
        'Video to send. Pass a file\\_id as String to send a video that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a video from the Internet, or upload a new video using multipart/form-data. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
    width: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Video width' })),
  }),
  postSendVideoResponse200: t.Object({ ok: t.Boolean({ default: true }), result: MessageSchema }),
} as const

export type SendvideoModel = {
  [k in keyof typeof SendvideoModel]: UnwrapSchema<(typeof SendvideoModel)[k]>
}
