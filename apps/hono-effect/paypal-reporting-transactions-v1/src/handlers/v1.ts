import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/reporting/transactions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 17, {
                expected: 'a string of at least 17 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 19, {
                expected: 'a string of at most 19 characters',
              }),
            ),
          ),
          transaction_type: Schema.optionalKey(Schema.String),
          transaction_status: Schema.optionalKey(Schema.String),
          transaction_amount: Schema.optionalKey(Schema.String),
          transaction_currency: Schema.optionalKey(Schema.String),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          payment_instrument_type: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          terminal_id: Schema.optionalKey(Schema.String),
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('transaction_info')),
          ),
          balance_affecting_records_only: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Y')),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reporting/balances',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          as_of_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
              ),
              Schema.makeFilter((input) => [...input].length >= 20, {
                expected: 'a string of at least 20 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          currency_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 3, {
                expected: 'a string of 3 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
