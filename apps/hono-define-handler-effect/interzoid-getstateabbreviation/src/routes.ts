import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getGetstateabbreviationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, state: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Abbreviation: Schema.optionalKey(Schema.String),
      Code: Schema.optionalKey(Schema.String),
      Credits: Schema.optionalKey(Schema.String),
      State: Schema.optionalKey(Schema.String),
    }),
  ),
})
