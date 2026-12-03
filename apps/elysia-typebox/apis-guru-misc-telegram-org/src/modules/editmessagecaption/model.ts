import { t, type UnwrapSchema } from 'elysia'
import {
  InlineKeyboardMarkupSchema,
  MessageSchema,
  MessageEntitySchema,
} from '../../components/schemas'

export const EditmessagecaptionModel = {
  postEditMessageCaptionBody: t.Object({
    caption: t.Optional(
      t.String({
        description: 'New caption of the message, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          'List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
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
          'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
      }),
    ),
    parse_mode: t.Optional(
      t.String({
        description:
          'Mode for parsing entities in the message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
  }),
  postEditMessageCaptionResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Union([MessageSchema, t.Boolean({ default: true })]),
  }),
} as const

export type EditmessagecaptionModel = {
  [k in keyof typeof EditmessagecaptionModel]: UnwrapSchema<(typeof EditmessagecaptionModel)[k]>
}
