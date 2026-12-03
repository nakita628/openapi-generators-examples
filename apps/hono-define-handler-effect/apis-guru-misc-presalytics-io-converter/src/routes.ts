import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const postSvgconvertHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      blob_name: Schema.optionalKey(Schema.String),
      blob_url: Schema.optionalKey(Schema.String),
    }),
  ),
})
