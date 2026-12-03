import * as v from 'valibot'

export const SourceSchema = v.pipe(
  v.pipe(v.picklist(['email', 'web', 'file', 'chat']), v.description('An enumeration.')),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const DocumentChunkMetadataSchema = v.pipe(
  v.partial(
    v.object({
      author: v.string(),
      collection_id: v.string(),
      created_at: v.string(),
      document_id: v.string(),
      keywords: v.array(v.string()),
      language: v.string(),
      source: SourceSchema,
      source_id: v.string(),
      time_period: v.string(),
      updated_at: v.string(),
      url: v.string(),
      user_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'DocumentChunkMetadata' }),
)

export type DocumentChunkMetadata = v.InferOutput<typeof DocumentChunkMetadataSchema>

export const DocumentChunkWithScoreSchema = v.pipe(
  v.object({
    embedding: v.optional(v.array(v.number())),
    id: v.optional(v.string()),
    metadata: DocumentChunkMetadataSchema,
    score: v.number(),
    text: v.string(),
  }),
  v.metadata({ ref: 'DocumentChunkWithScore' }),
)

export type DocumentChunkWithScore = v.InferOutput<typeof DocumentChunkWithScoreSchema>

export const DocumentMetadataFilterSchema = v.pipe(
  v.partial(
    v.object({
      author: v.string(),
      collection_id: v.string(),
      document_id: v.string(),
      end_date: v.string(),
      keywords: v.array(v.string()),
      language: v.string(),
      source: SourceSchema,
      source_id: v.string(),
      start_date: v.string(),
      time_period: v.string(),
      user_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'DocumentMetadataFilter' }),
)

export type DocumentMetadataFilter = v.InferOutput<typeof DocumentMetadataFilterSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({
    loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
    msg: v.string(),
    type: v.string(),
  }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const QuerySchema = v.pipe(
  v.object({
    filter: v.optional(DocumentMetadataFilterSchema),
    query: v.string(),
    top_k: v.optional(v.pipe(v.number(), v.integer()), 3),
  }),
  v.metadata({ ref: 'Query' }),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const QueryRequestSchema = v.pipe(
  v.object({ namespace: v.optional(v.string()), queries: v.array(QuerySchema) }),
  v.metadata({ ref: 'QueryRequest' }),
)

export type QueryRequest = v.InferOutput<typeof QueryRequestSchema>

export const QueryResultSchema = v.pipe(
  v.object({ query: v.string(), results: v.array(DocumentChunkWithScoreSchema) }),
  v.metadata({ ref: 'QueryResult' }),
)

export type QueryResult = v.InferOutput<typeof QueryResultSchema>

export const QueryResponseSchema = v.pipe(
  v.object({ results: v.array(QueryResultSchema) }),
  v.metadata({ ref: 'QueryResponse' }),
)

export type QueryResponse = v.InferOutput<typeof QueryResponseSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
