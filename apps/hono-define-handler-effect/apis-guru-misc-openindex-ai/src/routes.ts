import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const SourceSchema = Schema.Literals(['email', 'web', 'file', 'chat']).annotate({
  description: 'An enumeration.',
})

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const DocumentChunkMetadataSchema = Schema.Struct({
  author: Schema.optionalKey(Schema.String),
  collection_id: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  document_id: Schema.optionalKey(Schema.String),
  keywords: Schema.optionalKey(Schema.Array(Schema.String)),
  language: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  source_id: Schema.optionalKey(Schema.String),
  time_period: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  user_id: Schema.optionalKey(Schema.String),
})

export type DocumentChunkMetadata = Schema.Schema.Type<typeof DocumentChunkMetadataSchema>

export const DocumentChunkWithScoreSchema = Schema.Struct({
  embedding: Schema.optionalKey(Schema.Array(Schema.Number)),
  id: Schema.optionalKey(Schema.String),
  metadata: DocumentChunkMetadataSchema,
  score: Schema.Number,
  text: Schema.String,
})

export type DocumentChunkWithScore = Schema.Schema.Type<typeof DocumentChunkWithScoreSchema>

export const DocumentMetadataFilterSchema = Schema.Struct({
  author: Schema.optionalKey(Schema.String),
  collection_id: Schema.optionalKey(Schema.String),
  document_id: Schema.optionalKey(Schema.String),
  end_date: Schema.optionalKey(Schema.String),
  keywords: Schema.optionalKey(Schema.Array(Schema.String)),
  language: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  source_id: Schema.optionalKey(Schema.String),
  start_date: Schema.optionalKey(Schema.String),
  time_period: Schema.optionalKey(Schema.String),
  user_id: Schema.optionalKey(Schema.String),
})

export type DocumentMetadataFilter = Schema.Schema.Type<typeof DocumentMetadataFilterSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const QuerySchema = Schema.Struct({
  filter: Schema.optionalKey(DocumentMetadataFilterSchema),
  query: Schema.String,
  top_k: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(3))),
})

export type Query = Schema.Schema.Type<typeof QuerySchema>

export const QueryRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  queries: Schema.Array(QuerySchema),
})

export type QueryRequest = Schema.Schema.Type<typeof QueryRequestSchema>

export const QueryResultSchema = Schema.Struct({
  query: Schema.String,
  results: Schema.Array(DocumentChunkWithScoreSchema),
})

export type QueryResult = Schema.Schema.Type<typeof QueryResultSchema>

export const QueryResponseSchema = Schema.Struct({ results: Schema.Array(QueryResultSchema) })

export type QueryResponse = Schema.Schema.Type<typeof QueryResponseSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }

export const postQueryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QueryRequestSchema),
  response: Schema.toStandardSchemaV1(QueryResponseSchema),
})
