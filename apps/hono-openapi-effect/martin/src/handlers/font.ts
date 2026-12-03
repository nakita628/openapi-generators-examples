import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const fontHandler = new Hono().get(
  '/font/:fontstack/:start-:end',
  describeRoute({
    operationId: 'get_font',
    responses: {
      '200': { content: { 'application/x-protobuf': {} }, description: 'Glyph PBF range' },
      '400': { description: 'Invalid glyph range' },
      '404': { description: 'No matching font' },
    },
    tags: ['crate::srv'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        fontstack: Schema.String,
        start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
