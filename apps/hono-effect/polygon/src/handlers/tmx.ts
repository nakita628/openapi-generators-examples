import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const tmxHandler = new Hono().get(
  '/tmx/v1/corporate-events',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        date: Schema.optionalKey(Schema.String),
        'date.any_of': Schema.optionalKey(Schema.String),
        'date.gt': Schema.optionalKey(Schema.String),
        'date.gte': Schema.optionalKey(Schema.String),
        'date.lt': Schema.optionalKey(Schema.String),
        'date.lte': Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        'type.any_of': Schema.optionalKey(Schema.String),
        'type.gt': Schema.optionalKey(Schema.String),
        'type.gte': Schema.optionalKey(Schema.String),
        'type.lt': Schema.optionalKey(Schema.String),
        'type.lte': Schema.optionalKey(Schema.String),
        status: Schema.optionalKey(Schema.String),
        'status.any_of': Schema.optionalKey(Schema.String),
        'status.gt': Schema.optionalKey(Schema.String),
        'status.gte': Schema.optionalKey(Schema.String),
        'status.lt': Schema.optionalKey(Schema.String),
        'status.lte': Schema.optionalKey(Schema.String),
        ticker: Schema.optionalKey(Schema.String),
        'ticker.any_of': Schema.optionalKey(Schema.String),
        'ticker.gt': Schema.optionalKey(Schema.String),
        'ticker.gte': Schema.optionalKey(Schema.String),
        'ticker.lt': Schema.optionalKey(Schema.String),
        'ticker.lte': Schema.optionalKey(Schema.String),
        isin: Schema.optionalKey(Schema.String),
        'isin.any_of': Schema.optionalKey(Schema.String),
        'isin.gt': Schema.optionalKey(Schema.String),
        'isin.gte': Schema.optionalKey(Schema.String),
        'isin.lt': Schema.optionalKey(Schema.String),
        'isin.lte': Schema.optionalKey(Schema.String),
        trading_venue: Schema.optionalKey(Schema.String),
        'trading_venue.any_of': Schema.optionalKey(Schema.String),
        'trading_venue.gt': Schema.optionalKey(Schema.String),
        'trading_venue.gte': Schema.optionalKey(Schema.String),
        'trading_venue.lt': Schema.optionalKey(Schema.String),
        'trading_venue.lte': Schema.optionalKey(Schema.String),
        tmx_company_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        'tmx_company_id.gt': Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        'tmx_company_id.gte': Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        'tmx_company_id.lt': Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        'tmx_company_id.lte': Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        tmx_record_id: Schema.optionalKey(Schema.String),
        'tmx_record_id.any_of': Schema.optionalKey(Schema.String),
        'tmx_record_id.gt': Schema.optionalKey(Schema.String),
        'tmx_record_id.gte': Schema.optionalKey(Schema.String),
        'tmx_record_id.lt': Schema.optionalKey(Schema.String),
        'tmx_record_id.lte': Schema.optionalKey(Schema.String),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date.desc'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
