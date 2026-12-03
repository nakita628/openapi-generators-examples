import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      test: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
    }),
  ),
})
