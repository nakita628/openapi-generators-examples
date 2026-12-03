import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const getBng2latlongEastingNorthingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      easting: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      northing: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      easting: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [326897] }),
      ),
      error: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'Both <easting> and <northing> must be provided, must be positive integers, and must be within range.',
          ],
        }),
      ),
      latitude: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [55.95271] })),
      longitude: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [-3.17227] })),
      northing: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [673919] }),
      ),
      status: Schema.optionalKey(Schema.Literals(['ok', 'error'])),
    }),
  ),
})
