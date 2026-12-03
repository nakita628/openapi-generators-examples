import { Schema } from 'effect'

export const ResultSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  permalink: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Result' })

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const SearchRequestSchema = Schema.Struct({
  query: Schema.String.annotate({ description: 'Search query' }),
}).annotate({ identifier: 'searchRequest' })

export type SearchRequest = Schema.Schema.Type<typeof SearchRequestSchema>
