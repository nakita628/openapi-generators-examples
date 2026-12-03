import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const splitsCalendarHandler = new Hono().get(
  '/splits_calendar',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        symbol: Schema.optionalKey(Schema.String),
        figi: Schema.optionalKey(Schema.String),
        isin: Schema.optionalKey(Schema.String),
        cusip: Schema.optionalKey(Schema.String),
        exchange: Schema.optionalKey(Schema.String),
        mic_code: Schema.optionalKey(Schema.String),
        country: Schema.optionalKey(Schema.String),
        start_date: Schema.optionalKey(Schema.String),
        end_date: Schema.optionalKey(Schema.String),
        outputsize: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
        page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
