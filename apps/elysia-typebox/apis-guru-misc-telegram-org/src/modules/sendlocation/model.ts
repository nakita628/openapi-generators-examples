import { t, type UnwrapSchema } from 'elysia'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../../components/schemas'

export const SendlocationModel = {
  postSendLocationBody: t.Object({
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
    heading: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
      }),
    ),
    horizontal_accuracy: t.Optional(
      t.Number({
        description: 'The radius of uncertainty for the location, measured in meters; 0-1500',
      }),
    ),
    latitude: t.Number({ description: 'Latitude of the location' }),
    live_period: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Period in seconds for which the location will be updated (see [Live Locations](https://telegram.org/blog/live-locations), should be between 60 and 86400.',
      }),
    ),
    longitude: t.Number({ description: 'Longitude of the location' }),
    proximity_alert_radius: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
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
  postSendLocationResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: MessageSchema,
  }),
} as const

export type SendlocationModel = {
  [k in keyof typeof SendlocationModel]: UnwrapSchema<(typeof SendlocationModel)[k]>
}
