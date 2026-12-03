import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const postMakePdfHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      html: Schema.optionalKey(Schema.String),
      key: Schema.String,
      url: Schema.optionalKey(Schema.String),
    }),
  ),
})
