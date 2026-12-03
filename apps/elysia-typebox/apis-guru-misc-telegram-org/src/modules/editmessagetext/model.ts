import { t, type UnwrapSchema } from 'elysia'
import {
  InlineKeyboardMarkupSchema,
  MessageSchema,
  MessageEntitySchema,
} from '../../components/schemas'

export const EditmessagetextModel = {
  postEditMessageTextBody: t.Object({
    chat_id: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
        description:
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      }),
    ),
    disable_web_page_preview: t.Optional(
      t.Boolean({ description: 'Disables link previews for links in this message' }),
    ),
    entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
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
          'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    text: t.String({
      description: 'New text of the message, 1-4096 characters after entities parsing',
    }),
  }),
  postEditMessageTextResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Union([MessageSchema, t.Boolean({ default: true })]),
  }),
} as const

export type EditmessagetextModel = {
  [k in keyof typeof EditmessagetextModel]: UnwrapSchema<(typeof EditmessagetextModel)[k]>
}
