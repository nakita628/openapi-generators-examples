import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SourceSchema = type("'email' | 'web' | 'file' | 'chat'")
  .describe('An enumeration.')
  .configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const DocumentChunkMetadataSchema = type({
  'author?': 'string',
  'collection_id?': 'string',
  'created_at?': 'string',
  'document_id?': 'string',
  'keywords?': 'string[]',
  'language?': 'string',
  'source?': SourceSchema,
  'source_id?': 'string',
  'time_period?': 'string',
  'updated_at?': 'string',
  'url?': 'string',
  'user_id?': 'string',
}).configure({ ref: 'DocumentChunkMetadata' })

export type DocumentChunkMetadata = typeof DocumentChunkMetadataSchema.infer

export const DocumentChunkWithScoreSchema = type({
  'embedding?': 'number[]',
  'id?': 'string',
  metadata: DocumentChunkMetadataSchema,
  score: 'number',
  text: 'string',
}).configure({ ref: 'DocumentChunkWithScore' })

export type DocumentChunkWithScore = typeof DocumentChunkWithScoreSchema.infer

export const DocumentMetadataFilterSchema = type({
  'author?': 'string',
  'collection_id?': 'string',
  'document_id?': 'string',
  'end_date?': 'string',
  'keywords?': 'string[]',
  'language?': 'string',
  'source?': SourceSchema,
  'source_id?': 'string',
  'start_date?': 'string',
  'time_period?': 'string',
  'user_id?': 'string',
}).configure({ ref: 'DocumentMetadataFilter' })

export type DocumentMetadataFilter = typeof DocumentMetadataFilterSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'HTTPValidationError' })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const QuerySchema = type({
  'filter?': DocumentMetadataFilterSchema,
  query: 'string',
  'top_k?': 'number.integer',
}).configure({ ref: 'Query' })

export type Query = typeof QuerySchema.infer

export const QueryRequestSchema = type({
  'namespace?': 'string',
  queries: type(QuerySchema).array(),
}).configure({ ref: 'QueryRequest' })

export type QueryRequest = typeof QueryRequestSchema.infer

export const QueryResultSchema = type({
  query: 'string',
  results: type(DocumentChunkWithScoreSchema).array(),
}).configure({ ref: 'QueryResult' })

export type QueryResult = typeof QueryResultSchema.infer

export const QueryResponseSchema = type({ results: type(QueryResultSchema).array() }).configure({
  ref: 'QueryResponse',
})

export type QueryResponse = typeof QueryResponseSchema.infer

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
