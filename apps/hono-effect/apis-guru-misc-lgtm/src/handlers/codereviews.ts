import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const codereviewsHandler = new Hono()
  .post(
    '/codereviews/:project-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-id': Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          base: Schema.String,
          'external-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          'review-url': Schema.optionalKey(Schema.String),
          'callback-url': Schema.optionalKey(Schema.String),
          'callback-secret': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/codereviews/:review-id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'review-id': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
