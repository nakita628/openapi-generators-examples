import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const prioritiesHandler = new Hono().get(
  '/priorities',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        cursor: Schema.optionalKey(Schema.String),
        per_page: Schema.optionalKey(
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
        path: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
