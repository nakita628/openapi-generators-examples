import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getAiNewsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
})
