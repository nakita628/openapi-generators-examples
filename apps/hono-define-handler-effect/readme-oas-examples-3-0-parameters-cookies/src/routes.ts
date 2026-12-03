import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const postPostHandler = defineHandler({
  cookie: Schema.toStandardSchemaV1(
    Schema.Struct({
      foo: Schema.optionalKey(Schema.String),
      bar: Schema.optionalKey(Schema.String),
    }),
  ),
})
