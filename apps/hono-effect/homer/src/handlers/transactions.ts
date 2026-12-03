import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { SearchObjectSchema, TransactionSessionRequestSchema } from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          to: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'page[limit]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'filter[transaction_id]': Schema.optionalKey(Schema.String),
          'filter[src_ip]': Schema.optionalKey(Schema.String),
          'filter[dst_ip]': Schema.optionalKey(Schema.String),
          'filter[protocol]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'filter[method]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchObjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/messages',
    sValidator('json', Schema.toStandardSchemaV1(TransactionSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/qos',
    sValidator('json', Schema.toStandardSchemaV1(TransactionSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
