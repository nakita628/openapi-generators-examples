import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getGetaddressmatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ license: Schema.String, address: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Code: Schema.optionalKey(Schema.String),
      Credits: Schema.optionalKey(Schema.String),
      Simkey: Schema.optionalKey(Schema.String),
    }),
  ),
})
