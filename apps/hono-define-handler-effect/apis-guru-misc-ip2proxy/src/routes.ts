import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      package: Schema.optionalKey(Schema.String),
      ip: Schema.String,
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
      key: Schema.String,
    }),
  ),
})
