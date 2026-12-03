import { t, type UnwrapSchema } from 'elysia'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../../components/schemas'

export const EditmessagelivelocationModel = {
  postEditMessageLiveLocationBody: t.Object({
    chat_id: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
        description:
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      }),
    ),
    heading: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
      }),
    ),
    horizontal_accuracy: t.Optional(
      t.Number({
        description: 'The radius of uncertainty for the location, measured in meters; 0-1500',
      }),
    ),
    inline_message_id: t.Optional(
      t.String({
        description:
          'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      }),
    ),
    latitude: t.Number({ description: 'Latitude of new location' }),
    longitude: t.Number({ description: 'Longitude of new location' }),
    message_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
      }),
    ),
    proximity_alert_radius: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
  }),
  postEditMessageLiveLocationResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Union([MessageSchema, t.Boolean({ default: true })]),
  }),
} as const

export type EditmessagelivelocationModel = {
  [k in keyof typeof EditmessagelivelocationModel]: UnwrapSchema<
    (typeof EditmessagelivelocationModel)[k]
  >
}
