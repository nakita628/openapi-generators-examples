import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const defaultStreamsHandler = new Hono()
  .post(
    '/default_streams',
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
            .annotate({ description: 'The ID of the target channel.\n', jsonSchemaExamples: [10] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/default_streams',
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
            .annotate({ description: 'The ID of the target channel.\n', jsonSchemaExamples: [10] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
