import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  getChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelBroadcasts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.String,
          lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefault(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefault(Effect.succeed('available')),
          ),
          mixin: Schema.optionalKey(
            Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
          ),
          per_page: Schema.Union([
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
            ),
          from: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelHighlights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.String,
          lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefault(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefault(Effect.succeed('available')),
          ),
          live: Schema.optionalKey(Schema.Boolean),
          mixin: Schema.optionalKey(
            Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelProgrammes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.String,
          lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefault(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefault(Effect.succeed('available')),
          ),
          page: Schema.Union([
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
            ),
          per_page: Schema.Union([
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
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelScheduleDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.String,
          date: Schema.String,
          lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefault(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefault(Effect.succeed('available')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
