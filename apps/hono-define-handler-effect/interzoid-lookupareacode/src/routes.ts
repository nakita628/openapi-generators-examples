import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getGetareacodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ license: Schema.String, areacode: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Abbreviation: Schema.optionalKey(Schema.String),
      AreaCode: Schema.optionalKey(Schema.String),
      Code: Schema.optionalKey(Schema.String),
      Credits: Schema.optionalKey(Schema.String),
      Locale: Schema.optionalKey(Schema.String),
      PrimaryCity: Schema.optionalKey(Schema.String),
    }),
  ),
})
