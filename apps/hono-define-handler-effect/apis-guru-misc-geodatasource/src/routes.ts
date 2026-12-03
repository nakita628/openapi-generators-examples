import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const getCityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String,
      lng: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      lat: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
    }),
  ),
})
