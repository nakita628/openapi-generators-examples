import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getGetglobalnumberinfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ license: Schema.String, intlnumber: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Code: Schema.optionalKey(Schema.String),
      Country: Schema.optionalKey(Schema.String),
      Credits: Schema.optionalKey(Schema.String),
      Language2: Schema.optionalKey(Schema.String),
      Language3: Schema.optionalKey(Schema.String),
      Mobile: Schema.optionalKey(Schema.String),
      PrimaryCity: Schema.optionalKey(Schema.String),
      PrimaryLanguage: Schema.optionalKey(Schema.String),
      Region: Schema.optionalKey(Schema.String),
      Wealth: Schema.optionalKey(Schema.String),
    }),
  ),
})
