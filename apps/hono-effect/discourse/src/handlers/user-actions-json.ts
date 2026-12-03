import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        username: Schema.String,
        filter: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
