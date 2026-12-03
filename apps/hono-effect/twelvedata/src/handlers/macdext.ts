import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { IntervalEnumSchema, TypeEnumSchema } from '../components'

export const macdextHandler = new Hono().get(
  '/macdext',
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
        series_type: Schema.Literals(['close', 'open', 'high', 'low', 'volume']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('open')),
        ),
        fast_period: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(12n))),
        fast_ma_type: Schema.Literals([
          'SMA',
          'EMA',
          'WMA',
          'DEMA',
          'TEMA',
          'TRIMA',
          'KAMA',
          'MAMA',
          'T3MA',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('SMA'))),
        slow_period: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(26n))),
        slow_ma_type: Schema.Literals([
          'SMA',
          'EMA',
          'WMA',
          'DEMA',
          'TEMA',
          'TRIMA',
          'KAMA',
          'MAMA',
          'T3MA',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('SMA'))),
        signal_period: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(9n))),
        signal_ma_type: Schema.Literals([
          'SMA',
          'EMA',
          'WMA',
          'DEMA',
          'TEMA',
          'TRIMA',
          'KAMA',
          'MAMA',
          'T3MA',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('SMA'))),
        include_ohlc: Schema.String.check(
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
