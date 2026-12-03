import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getGetcitystandardHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, city: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      CityStandard: Schema.optionalKey(Schema.String),
      Code: Schema.optionalKey(Schema.String),
      Credits: Schema.optionalKey(Schema.String),
    }),
  ),
})
