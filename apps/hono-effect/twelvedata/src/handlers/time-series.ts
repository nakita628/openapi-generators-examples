import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { IntervalEnumSchema, TypeEnumSchema } from '../components'

export const timeSeriesHandler = new Hono()
  .get(
    '/time_series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          interval: IntervalEnumSchema,
          outputsize: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(30n))),
          exchange: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(TypeEnumSchema),
          timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Exchange'))),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          prepost: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          format: Schema.Literals(['JSON', 'CSV']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('JSON')),
          ),
          delimiter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(';'))),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(-1n))),
          previous_close: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          adjust: Schema.Literals(['all', 'splits', 'dividends', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('splits')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_series/cross',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          base: Schema.String,
          base_type: Schema.optionalKey(Schema.String),
          base_exchange: Schema.optionalKey(Schema.String),
          base_mic_code: Schema.optionalKey(Schema.String),
          quote: Schema.String,
          quote_type: Schema.optionalKey(Schema.String),
          quote_exchange: Schema.optionalKey(Schema.String),
          quote_mic_code: Schema.optionalKey(Schema.String),
          interval: IntervalEnumSchema,
          outputsize: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          format: Schema.Literals(['JSON', 'CSV']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('JSON')),
          ),
          delimiter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(';'))),
          prepost: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          adjust: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          dp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(5n))),
          timezone: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
