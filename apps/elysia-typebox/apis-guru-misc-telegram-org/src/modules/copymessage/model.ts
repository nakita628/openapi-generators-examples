import { t, type UnwrapSchema } from 'elysia'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageEntitySchema,
  MessageIdSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../../components/schemas'

export const CopymessageModel = {
  postCopyMessageBody: t.Object({
    allow_sending_without_reply: t.Optional(
      t.Boolean({
        description:
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      }),
    ),
    caption: t.Optional(
      t.String({
        description:
          'New caption for media, 0-1024 characters after entities parsing. If not specified, the original caption is kept',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          'List of special entities that appear in the new caption, which can be specified instead of *parse\\_mode*',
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
    from_chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
    }),
    message_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Message identifier in the chat specified in *from\\_chat\\_id*',
    }),
    parse_mode: t.Optional(
      t.String({
        description:
          'Mode for parsing entities in the new caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
  }),
  postCopyMessageResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: MessageIdSchema,
  }),
} as const

export type CopymessageModel = {
  [k in keyof typeof CopymessageModel]: UnwrapSchema<(typeof CopymessageModel)[k]>
}
