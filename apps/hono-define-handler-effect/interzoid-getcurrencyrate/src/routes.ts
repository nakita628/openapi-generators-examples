import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getGetcurrencyrateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ license: Schema.String, symbol: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Code: Schema.optionalKey(Schema.String),
      Country: Schema.optionalKey(Schema.String),
      Credits: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
      Rate: Schema.optionalKey(Schema.String),
      Symbol: Schema.optionalKey(Schema.String),
    }),
  ),
})
