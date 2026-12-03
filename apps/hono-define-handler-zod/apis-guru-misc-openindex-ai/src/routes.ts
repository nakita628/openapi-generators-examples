import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SourceSchema = z
  .enum(['email', 'web', 'file', 'chat'])
  .meta({ description: 'An enumeration.' })

export type Source = z.infer<typeof SourceSchema>

export const DocumentChunkMetadataSchema = z.object({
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

export type DocumentChunkMetadata = z.infer<typeof DocumentChunkMetadataSchema>

export const DocumentChunkWithScoreSchema = z.object({
  embedding: z.array(z.number()).exactOptional(),
  id: z.string().exactOptional(),
  metadata: DocumentChunkMetadataSchema,
  score: z.number(),
  text: z.string(),
})

export type DocumentChunkWithScore = z.infer<typeof DocumentChunkWithScoreSchema>

export const DocumentMetadataFilterSchema = z.object({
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

export type DocumentMetadataFilter = z.infer<typeof DocumentMetadataFilterSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.union([z.string(), z.int()])),
  msg: z.string(),
  type: z.string(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const QuerySchema = z.object({
  filter: DocumentMetadataFilterSchema.exactOptional(),
  query: z.string(),
  top_k: z.int().default(3).exactOptional(),
})

export type Query = z.infer<typeof QuerySchema>

export const QueryRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  queries: z.array(QuerySchema),
})

export type QueryRequest = z.infer<typeof QueryRequestSchema>

export const QueryResultSchema = z.object({
  query: z.string(),
  results: z.array(DocumentChunkWithScoreSchema),
})

export type QueryResult = z.infer<typeof QueryResultSchema>

export const QueryResponseSchema = z.object({ results: z.array(QueryResultSchema) })

export type QueryResponse = z.infer<typeof QueryResponseSchema>

export const HTTPBearerSecurityScheme = { scheme: 'bearer', type: 'http' }

export const postQueryHandler = defineHandler({
  json: QueryRequestSchema,
  response: QueryResponseSchema,
})
