import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const providersHandler = new Hono()
  .get(
    '/providers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capability: Schema.optionalKey(Schema.String),
          dataset$filter: Schema.optionalKey(Schema.String),
          fullAccountNumberFields: Schema.optionalKey(Schema.String),
          institutionId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          skip: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          top: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/count',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capability: Schema.optionalKey(Schema.String),
          dataset$filter: Schema.optionalKey(Schema.String),
          fullAccountNumberFields: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
