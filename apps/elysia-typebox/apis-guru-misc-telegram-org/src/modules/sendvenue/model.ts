import { t, type UnwrapSchema } from 'elysia'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../../components/schemas'

export const SendvenueModel = {
  postSendVenueBody: t.Object({
    address: t.String({ description: 'Address of the venue' }),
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
    foursquare_id: t.Optional(t.String({ description: 'Foursquare identifier of the venue' })),
    foursquare_type: t.Optional(
      t.String({
        description:
          'Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
      }),
    ),
    google_place_id: t.Optional(t.String({ description: 'Google Places identifier of the venue' })),
    google_place_type: t.Optional(
      t.String({
        description:
          'Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
      }),
    ),
    latitude: t.Number({ description: 'Latitude of the venue' }),
    longitude: t.Number({ description: 'Longitude of the venue' }),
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
    title: t.String({ description: 'Name of the venue' }),
  }),
  postSendVenueResponse200: t.Object({ ok: t.Boolean({ default: true }), result: MessageSchema }),
} as const

export type SendvenueModel = {
  [k in keyof typeof SendvenueModel]: UnwrapSchema<(typeof SendvenueModel)[k]>
}
