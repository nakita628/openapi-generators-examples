import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getApiV1SuggestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ '': Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({
      jsonSchemaExamples: [['mynewdomain.at', 'newdomain.at']],
    }),
  ),
})
