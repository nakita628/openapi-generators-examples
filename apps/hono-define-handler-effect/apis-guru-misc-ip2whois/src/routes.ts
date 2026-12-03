import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.String,
      key: Schema.String,
      format: Schema.optionalKey(Schema.String),
    }),
  ),
})
