import { Elysia } from 'elysia'
import {
  DocumentChunkMetadataSchema,
  DocumentChunkWithScoreSchema,
  DocumentMetadataFilterSchema,
  HTTPValidationErrorSchema,
  QuerySchema,
  QueryRequestSchema,
  QueryResponseSchema,
  QueryResultSchema,
  SourceSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { QueryModel } from './model'

export const query = new Elysia()
  .model({
    DocumentChunkMetadata: DocumentChunkMetadataSchema,
    DocumentChunkWithScore: DocumentChunkWithScoreSchema,
    DocumentMetadataFilter: DocumentMetadataFilterSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Query: QuerySchema,
    QueryRequest: QueryRequestSchema,
    QueryResponse: QueryResponseSchema,
    QueryResult: QueryResultSchema,
    Source: SourceSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/query', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QueryRequest',
    response: { 200: 'QueryResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Query',
      description:
        "Accepts search query objects array each with query and optional filter. Break down complex questions into sub-questions. Refine results by criteria, e.g. time / source, don't do this often. Split queries if ResponseTooLargeError occurs.",
      operationId: 'query_query_post',
      security: [{ HTTPBearer: [] }],
    },
  })
