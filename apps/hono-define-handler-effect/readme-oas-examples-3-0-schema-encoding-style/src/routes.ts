import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const putFormPrimitiveHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(Schema.String),
      array: Schema.optionalKey(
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
      object: Schema.optionalKey(
        Schema.Struct({
          foo: Schema.optionalKey(Schema.String),
          bar: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})
