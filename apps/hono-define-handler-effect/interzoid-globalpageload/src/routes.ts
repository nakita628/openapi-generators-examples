import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getGlobalpageloadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ license: Schema.String, origin: Schema.String, url: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Code: Schema.optionalKey(Schema.String),
      Contents: Schema.optionalKey(Schema.String),
      Credits: Schema.optionalKey(Schema.String),
      Origin: Schema.optionalKey(Schema.String),
      PageResponseStatus: Schema.optionalKey(Schema.String),
      Seconds: Schema.optionalKey(Schema.String),
    }),
  ),
})
