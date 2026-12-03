import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const edgarFilingsHandler = new Hono().get(
  '/edgar_filings/archive',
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
        form_type: Schema.optionalKey(Schema.String),
        filled_from: Schema.optionalKey(Schema.String),
        filled_to: Schema.optionalKey(Schema.String),
        page: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
        page_size: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
