import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getContentJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sql: Schema.String, _shape: Schema.Literal('array') }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})
