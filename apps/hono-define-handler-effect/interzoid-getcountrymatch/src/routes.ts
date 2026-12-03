import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getGetcountrymatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ license: Schema.String, country: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Code: Schema.optionalKey(Schema.String),
      Credits: Schema.optionalKey(Schema.String),
      Simkey: Schema.optionalKey(Schema.String),
    }),
  ),
})
