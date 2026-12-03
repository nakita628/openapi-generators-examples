import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ResultSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  permalink: Schema.optionalKey(Schema.String),
})

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const SearchRequestSchema = Schema.Struct({
  query: Schema.String.annotate({ description: 'Search query' }),
})

export type SearchRequest = Schema.Schema.Type<typeof SearchRequestSchema>

export const postAiAlphaSearchMessagesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SearchRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ok: Schema.Boolean.annotate({
        description: 'Boolean indicating whether or not the request was successful',
      }),
      results: Schema.optionalKey(Schema.Array(ResultSchema)),
    }),
  ),
})
