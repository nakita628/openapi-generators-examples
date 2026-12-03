import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getV1ValidationSingleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
      email: Schema.String,
      key: Schema.String,
    }),
  ),
})
