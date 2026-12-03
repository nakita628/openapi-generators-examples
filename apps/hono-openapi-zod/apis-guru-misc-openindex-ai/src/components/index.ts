import * as z from 'zod'

export const SourceSchema = z
  .enum(['email', 'web', 'file', 'chat'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'Source' })

export type Source = z.infer<typeof SourceSchema>

export const DocumentChunkMetadataSchema = z
  .object({
    author: z.string().exactOptional(),
    collection_id: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
    document_id: z.string().exactOptional(),
    keywords: z.array(z.string()).exactOptional(),
    language: z.string().exactOptional(),
    source: SourceSchema.exactOptional(),
    source_id: z.string().exactOptional(),
    time_period: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    url: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .meta({ ref: 'DocumentChunkMetadata' })

export type DocumentChunkMetadata = z.infer<typeof DocumentChunkMetadataSchema>

export const DocumentChunkWithScoreSchema = z
  .object({
    embedding: z.array(z.number()).exactOptional(),
    id: z.string().exactOptional(),
    metadata: DocumentChunkMetadataSchema,
    score: z.number(),
    text: z.string(),
  })
  .meta({ ref: 'DocumentChunkWithScore' })

export type DocumentChunkWithScore = z.infer<typeof DocumentChunkWithScoreSchema>

export const DocumentMetadataFilterSchema = z
  .object({
    author: z.string().exactOptional(),
    collection_id: z.string().exactOptional(),
    document_id: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    keywords: z.array(z.string()).exactOptional(),
    language: z.string().exactOptional(),
    source: SourceSchema.exactOptional(),
    source_id: z.string().exactOptional(),
    start_date: z.string().exactOptional(),
    time_period: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
  })
  .meta({ ref: 'DocumentMetadataFilter' })

export type DocumentMetadataFilter = z.infer<typeof DocumentMetadataFilterSchema>

export const ValidationErrorSchema = z
  .object({ loc: z.array(z.union([z.string(), z.int()])), msg: z.string(), type: z.string() })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z
  .object({ detail: z.array(ValidationErrorSchema).exactOptional() })
  .meta({ ref: 'HTTPValidationError' })

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const QuerySchema = z
  .object({
    filter: DocumentMetadataFilterSchema.exactOptional(),
    query: z.string(),
    top_k: z.int().default(3).exactOptional(),
  })
  .meta({ ref: 'Query' })

export type Query = z.infer<typeof QuerySchema>

export const QueryRequestSchema = z
  .object({ namespace: z.string().exactOptional(), queries: z.array(QuerySchema) })
  .meta({ ref: 'QueryRequest' })

export type QueryRequest = z.infer<typeof QueryRequestSchema>

export const QueryResultSchema = z
  .object({ query: z.string(), results: z.array(DocumentChunkWithScoreSchema) })
  .meta({ ref: 'QueryResult' })

export type QueryResult = z.infer<typeof QueryResultSchema>

export const QueryResponseSchema = z
  .object({ results: z.array(QueryResultSchema) })
  .meta({ ref: 'QueryResponse' })

export type QueryResponse = z.infer<typeof QueryResponseSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }
