import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const consumerSpendingHandler = new Hono()
  .get(
    '/consumer-spending/eu/v1/merchant-aggregates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_date: Schema.optionalKey(Schema.String),
          'transaction_date.gt': Schema.optionalKey(Schema.String),
          'transaction_date.gte': Schema.optionalKey(Schema.String),
          'transaction_date.lt': Schema.optionalKey(Schema.String),
          'transaction_date.lte': Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          'name.any_of': Schema.optionalKey(Schema.String),
          'name.gt': Schema.optionalKey(Schema.String),
          'name.gte': Schema.optionalKey(Schema.String),
          'name.lt': Schema.optionalKey(Schema.String),
          'name.lte': Schema.optionalKey(Schema.String),
          user_country: Schema.optionalKey(
            Schema.Literals(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown']),
          ),
          'user_country.any_of': Schema.optionalKey(
            Schema.Literals(['UK', 'DE', 'FR', 'ES', 'IT', 'AT', 'unknown']),
          ),
          channel: Schema.optionalKey(Schema.Literals(['online', 'offline', 'bnpl'])),
          'channel.any_of': Schema.optionalKey(Schema.Literals(['online', 'offline', 'bnpl'])),
          consumer_type: Schema.optionalKey(
            Schema.Literals(['consumer_credit', 'consumer_debit', 'open_banking']),
          ),
          'consumer_type.any_of': Schema.optionalKey(
            Schema.Literals(['consumer_credit', 'consumer_debit', 'open_banking']),
          ),
          parent_name: Schema.optionalKey(Schema.String),
          'parent_name.any_of': Schema.optionalKey(Schema.String),
          'parent_name.gt': Schema.optionalKey(Schema.String),
          'parent_name.gte': Schema.optionalKey(Schema.String),
          'parent_name.lt': Schema.optionalKey(Schema.String),
          'parent_name.lte': Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(5000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('transaction_date.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumer-spending/eu/v1/merchant-hierarchy',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lookup_name: Schema.optionalKey(Schema.String),
          'lookup_name.any_of': Schema.optionalKey(Schema.String),
          'lookup_name.gt': Schema.optionalKey(Schema.String),
          'lookup_name.gte': Schema.optionalKey(Schema.String),
          'lookup_name.lt': Schema.optionalKey(Schema.String),
          'lookup_name.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          listing_status: Schema.optionalKey(Schema.Literals(['public', 'private'])),
          'listing_status.any_of': Schema.optionalKey(Schema.Literals(['public', 'private'])),
          active_from: Schema.optionalKey(Schema.String),
          'active_from.gt': Schema.optionalKey(Schema.String),
          'active_from.gte': Schema.optionalKey(Schema.String),
          'active_from.lt': Schema.optionalKey(Schema.String),
          'active_from.lte': Schema.optionalKey(Schema.String),
          active_to: Schema.optionalKey(Schema.String),
          'active_to.gt': Schema.optionalKey(Schema.String),
          'active_to.gte': Schema.optionalKey(Schema.String),
          'active_to.lt': Schema.optionalKey(Schema.String),
          'active_to.lte': Schema.optionalKey(Schema.String),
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
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('lookup_name.asc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
