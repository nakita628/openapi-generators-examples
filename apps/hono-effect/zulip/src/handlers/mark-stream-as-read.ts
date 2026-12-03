import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const markStreamAsReadHandler = new Hono().post(
  '/mark_stream_as_read',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        stream_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'The ID of the channel to access.\n',
            jsonSchemaExamples: [43],
          }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
