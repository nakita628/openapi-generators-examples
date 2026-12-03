import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getGetcompanymatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ license: Schema.String, company: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Code: Schema.optionalKey(Schema.String),
      Credits: Schema.optionalKey(Schema.String),
      Simkey: Schema.optionalKey(Schema.String),
    }),
  ),
})
