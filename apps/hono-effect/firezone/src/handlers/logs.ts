import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const logsHandler = new Hono()
  .get(
    '/logs/:log_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ log_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          limit: Schema.optionalKey(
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
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          begin: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          actor_id: Schema.optionalKey(Schema.String),
          actor_email: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
