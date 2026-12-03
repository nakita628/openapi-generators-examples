import { Type, type Static } from 'typebox'

export const SourceSchema = Type.Union(
  [Type.Literal('email'), Type.Literal('web'), Type.Literal('file'), Type.Literal('chat')],
  { ref: 'Source', description: 'An enumeration.' },
)

export type Source = Static<typeof SourceSchema>

export const DocumentChunkMetadataSchema = Type.Object(
  {
    author: Type.Optional(Type.String()),
    collection_id: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    document_id: Type.Optional(Type.String()),
    keywords: Type.Optional(Type.Array(Type.String())),
    language: Type.Optional(Type.String()),
    source: Type.Optional(SourceSchema),
    source_id: Type.Optional(Type.String()),
    time_period: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.String()),
  },
  { ref: 'DocumentChunkMetadata' },
)

export type DocumentChunkMetadata = Static<typeof DocumentChunkMetadataSchema>

export const DocumentChunkWithScoreSchema = Type.Object(
  {
    embedding: Type.Optional(Type.Array(Type.Number())),
    id: Type.Optional(Type.String()),
    metadata: DocumentChunkMetadataSchema,
    score: Type.Number(),
    text: Type.String(),
  },
  { ref: 'DocumentChunkWithScore' },
)

export type DocumentChunkWithScore = Static<typeof DocumentChunkWithScoreSchema>

export const DocumentMetadataFilterSchema = Type.Object(
  {
    author: Type.Optional(Type.String()),
    collection_id: Type.Optional(Type.String()),
    document_id: Type.Optional(Type.String()),
    end_date: Type.Optional(Type.String()),
    keywords: Type.Optional(Type.Array(Type.String())),
    language: Type.Optional(Type.String()),
    source: Type.Optional(SourceSchema),
    source_id: Type.Optional(Type.String()),
    start_date: Type.Optional(Type.String()),
    time_period: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.String()),
  },
  { ref: 'DocumentMetadataFilter' },
)

export type DocumentMetadataFilter = Static<typeof DocumentMetadataFilterSchema>

export const ValidationErrorSchema = Type.Object(
  {
    loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    msg: Type.String(),
    type: Type.String(),
  },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const QuerySchema = Type.Object(
  {
    filter: Type.Optional(DocumentMetadataFilterSchema),
    query: Type.String(),
    top_k: Type.Optional(Type.Integer({ default: 3 })),
  },
  { ref: 'Query' },
)

export type Query = Static<typeof QuerySchema>

export const QueryRequestSchema = Type.Object(
  { namespace: Type.Optional(Type.String()), queries: Type.Array(QuerySchema) },
  { ref: 'QueryRequest' },
)

export type QueryRequest = Static<typeof QueryRequestSchema>

export const QueryResultSchema = Type.Object(
  { query: Type.String(), results: Type.Array(DocumentChunkWithScoreSchema) },
  { ref: 'QueryResult' },
)

export type QueryResult = Static<typeof QueryResultSchema>

export const QueryResponseSchema = Type.Object(
  { results: Type.Array(QueryResultSchema) },
  { ref: 'QueryResponse' },
)

export type QueryResponse = Static<typeof QueryResponseSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
