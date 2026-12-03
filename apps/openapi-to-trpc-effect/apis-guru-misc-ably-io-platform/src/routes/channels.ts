import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          prefix: Schema.optionalKey(Schema.String),
          by: Schema.optionalKey(Schema.Literals(['value', 'id'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([Schema.Array(ChannelDetailsSchema), Schema.Array(Schema.String)]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          channel_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          channel_id: Schema.String,
          start: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          end: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('now'))),
          direction: Schema.Literals(['forwards', 'backwards']).pipe(
            Schema.withDecodingDefault(Effect.succeed('backwards')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MessageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          channel_id: Schema.String,
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
            }),
          ),
          connectionId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The connection ID of the publisher of this message.',
            }),
          ),
          data: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string encoded payload, with the encoding specified below.',
            }),
          ),
          encoding: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
            }),
          ),
          extras: Schema.optionalKey(ExtrasSchema),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The event name, if provided.' }),
          ),
          timestamp: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
                readOnly: true,
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.optionalKey(Schema.String),
          messageId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdPresence: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          channel_id: Schema.String,
          clientId: Schema.optionalKey(Schema.String),
          connectionId: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PresenceMessageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdPresenceHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          channel_id: Schema.String,
          start: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          end: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('now'))),
          direction: Schema.Literals(['forwards', 'backwards']).pipe(
            Schema.withDecodingDefault(Effect.succeed('backwards')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PresenceMessageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
