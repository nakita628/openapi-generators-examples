import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { JsonObjectSchema } from '../components'

export const queryHandler = new Hono().get(
  '/query',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        term: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        filters: Schema.optionalKey(JsonObjectSchema),
        types: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        pageCursor: Schema.optionalKey(Schema.String),
        pageLimit: Schema.optionalKey(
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
        unknown: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
