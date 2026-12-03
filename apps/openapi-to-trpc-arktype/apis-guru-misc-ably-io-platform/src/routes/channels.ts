import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChannelDetailsSchema,
  ExtrasSchema,
  MessageSchema,
  PresenceMessageSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  getChannels: t.procedure
    .input(
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        'limit?': 'number.integer',
        'prefix?': 'string',
        'by?': "'value' | 'id'",
      }),
    )
    .output(type(type(ChannelDetailsSchema).array()).or('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelId: t.procedure
    .input(type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'", channel_id: 'string' }))
    .output(ChannelDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdMessages: t.procedure
    .input(
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        channel_id: 'string',
        'start?': 'string',
        'limit?': 'number.integer',
        'end?': 'string',
        'direction?': "'forwards' | 'backwards'",
      }),
    )
    .output(type(MessageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdMessages: t.procedure
    .input(
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        channel_id: 'string',
        'clientId?': type('string').describe(
          'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
        ),
        'connectionId?': type('string').describe(
          'The connection ID of the publisher of this message.',
        ),
        'data?': type('string').describe(
          'The string encoded payload, with the encoding specified below.',
        ),
        'encoding?': type('string').describe(
          'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
        ),
        'extras?': ExtrasSchema,
        'id?': type('string').describe(
          'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
        ),
        'name?': type('string').describe('The event name, if provided.'),
        'timestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
          ),
      }),
    )
    .output(type({ 'channel?': 'string', 'messageId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdPresence: t.procedure
    .input(
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        channel_id: 'string',
        'clientId?': 'string',
        'connectionId?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(type(PresenceMessageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdPresenceHistory: t.procedure
    .input(
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        channel_id: 'string',
        'start?': 'string',
        'limit?': 'number.integer',
        'end?': 'string',
        'direction?': "'forwards' | 'backwards'",
      }),
    )
    .output(type(PresenceMessageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
