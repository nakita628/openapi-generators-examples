import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const editMessageLiveLocationRouter = t.router({
  postEditMessageLiveLocation: t.procedure
    .input(
      type({
        'chat_id?': type('number.integer | string').describe(
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
        'heading?': type('number.integer').describe(
          'Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
        ),
        'horizontal_accuracy?': type('number').describe(
          'The radius of uncertainty for the location, measured in meters; 0-1500',
        ),
        'inline_message_id?': type('string').describe(
          'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        ),
        latitude: type('number').describe('Latitude of new location'),
        longitude: type('number').describe('Longitude of new location'),
        'message_id?': type('number.integer').describe(
          'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
        ),
        'proximity_alert_radius?': type('number.integer').describe(
          'Maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
        ),
        'reply_markup?': InlineKeyboardMarkupSchema,
      }),
    )
    .output(type({ ok: 'boolean', result: type(MessageSchema).or('boolean') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
