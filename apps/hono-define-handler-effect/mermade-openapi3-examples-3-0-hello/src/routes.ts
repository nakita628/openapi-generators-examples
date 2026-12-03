import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getHelloHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})
