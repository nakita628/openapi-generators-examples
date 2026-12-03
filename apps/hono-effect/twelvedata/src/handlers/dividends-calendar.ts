import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const dividendsCalendarHandler = new Hono().get(
  '/dividends_calendar',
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
        page: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
