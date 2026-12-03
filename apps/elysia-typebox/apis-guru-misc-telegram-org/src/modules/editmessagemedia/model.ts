import { t, type UnwrapSchema } from 'elysia'
import {
  InlineKeyboardMarkupSchema,
  InputMediaAnimationSchema,
  InputMediaAudioSchema,
  InputMediaDocumentSchema,
  InputMediaPhotoSchema,
  InputMediaVideoSchema,
  MessageSchema,
} from '../../components/schemas'

export const EditmessagemediaModel = {
  postEditMessageMediaBody: t.Form({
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
    media: t.Union(
      [
        InputMediaAnimationSchema,
        InputMediaDocumentSchema,
        InputMediaAudioSchema,
        InputMediaPhotoSchema,
        InputMediaVideoSchema,
      ],
      {
        externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmedia' },
        description:
          'This object represents the content of a media message to be sent. It should be one of',
      },
    ),
    message_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
  }),
  postEditMessageMediaResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Union([MessageSchema, t.Boolean({ default: true })]),
  }),
} as const

export type EditmessagemediaModel = {
  [k in keyof typeof EditmessagemediaModel]: UnwrapSchema<(typeof EditmessagemediaModel)[k]>
}
