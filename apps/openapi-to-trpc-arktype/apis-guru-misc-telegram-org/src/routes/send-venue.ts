import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

const t = initTRPC.create()

export const sendVenueRouter = t.router({
  postSendVenue: t.procedure
    .input(
      type({
        address: type('string').describe('Address of the venue'),
        'allow_sending_without_reply?': type('boolean').describe(
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
        ),
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
        'disable_notification?': type('boolean').describe(
          'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        ),
        'foursquare_id?': type('string').describe('Foursquare identifier of the venue'),
        'foursquare_type?': type('string').describe(
          'Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
        ),
        'google_place_id?': type('string').describe('Google Places identifier of the venue'),
        'google_place_type?': type('string').describe(
          'Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
        ),
        latitude: type('number').describe('Latitude of the venue'),
        longitude: type('number').describe('Longitude of the venue'),
        'reply_markup?': type(
          type(type(InlineKeyboardMarkupSchema).or(ReplyKeyboardMarkupSchema)).or(
            ReplyKeyboardRemoveSchema,
          ),
        )
          .or(ForceReplySchema)
          .describe(
            'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
          ),
        'reply_to_message_id?': type('number.integer').describe(
          'If the message is a reply, ID of the original message',
        ),
        title: type('string').describe('Name of the venue'),
      }),
    )
    .output(type({ ok: 'boolean', result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
