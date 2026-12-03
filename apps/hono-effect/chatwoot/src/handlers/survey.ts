import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const surveyHandler = new Hono().get(
  '/survey/responses/:conversation_uuid',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        conversation_uuid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
