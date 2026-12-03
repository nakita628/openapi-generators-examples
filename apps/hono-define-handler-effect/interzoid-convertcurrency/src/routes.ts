import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getConvertcurrencyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      license: Schema.String,
      from: Schema.String,
      to: Schema.String,
      amount: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Code: Schema.optionalKey(Schema.String),
      Converted: Schema.optionalKey(Schema.String),
      Credits: Schema.optionalKey(Schema.String),
      Currency: Schema.optionalKey(Schema.String),
    }),
  ),
})
