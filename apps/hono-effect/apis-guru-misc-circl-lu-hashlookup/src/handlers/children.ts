import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const childrenHandler = new Hono().get(
  '/children/:sha1/:count/:cursor',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sha1: Schema.String,
        count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        cursor: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
