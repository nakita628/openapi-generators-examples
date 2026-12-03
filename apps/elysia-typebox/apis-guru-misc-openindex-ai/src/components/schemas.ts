import { t } from 'elysia'

export const SourceSchema = t.UnionEnum(['email', 'web', 'file', 'chat'], {
  title: 'Source',
  description: 'An enumeration.',
  default: undefined,
})

export const DocumentChunkMetadataSchema = t.Object(
  {
    author: t.Optional(t.String({ title: 'Author' })),
    collection_id: t.Optional(t.String({ title: 'Collection Id' })),
    created_at: t.Optional(t.String({ title: 'Created At' })),
    document_id: t.Optional(t.String({ title: 'Document Id' })),
    keywords: t.Optional(t.Array(t.String(), { title: 'Keywords' })),
    language: t.Optional(t.String({ title: 'Language' })),
    source: t.Optional(SourceSchema),
    source_id: t.Optional(t.String({ title: 'Source Id' })),
    time_period: t.Optional(t.String({ title: 'Time Period' })),
    updated_at: t.Optional(t.String({ title: 'Updated At' })),
    url: t.Optional(t.String({ title: 'Url' })),
    user_id: t.Optional(t.String({ title: 'User Id' })),
  },
  { title: 'DocumentChunkMetadata' },
)

export const DocumentChunkWithScoreSchema = t.Object(
  {
    embedding: t.Optional(t.Array(t.Number(), { title: 'Embedding' })),
    id: t.Optional(t.String({ title: 'Id' })),
    metadata: DocumentChunkMetadataSchema,
    score: t.Number({ title: 'Score' }),
    text: t.String({ title: 'Text' }),
  },
  { title: 'DocumentChunkWithScore' },
)

export const DocumentMetadataFilterSchema = t.Object(
  {
    author: t.Optional(t.String({ title: 'Author' })),
    collection_id: t.Optional(t.String({ title: 'Collection Id' })),
    document_id: t.Optional(t.String({ title: 'Document Id' })),
    end_date: t.Optional(t.String({ title: 'End Date' })),
    keywords: t.Optional(t.Array(t.String(), { title: 'Keywords' })),
    language: t.Optional(t.String({ title: 'Language' })),
    source: t.Optional(SourceSchema),
    source_id: t.Optional(t.String({ title: 'Source Id' })),
    start_date: t.Optional(t.String({ title: 'Start Date' })),
    time_period: t.Optional(t.String({ title: 'Time Period' })),
    user_id: t.Optional(t.String({ title: 'User Id' })),
  },
  { title: 'DocumentMetadataFilter' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const QuerySchema = t.Object(
  {
    filter: t.Optional(DocumentMetadataFilterSchema),
    query: t.String({ title: 'Query' }),
    top_k: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Top K', default: 3 })),
  },
  { title: 'Query' },
)

export const QueryRequestSchema = t.Object(
  {
    namespace: t.Optional(t.String({ title: 'Namespace' })),
    queries: t.Array(QuerySchema, { title: 'Queries' }),
  },
  { title: 'QueryRequest' },
)

export const QueryResultSchema = t.Object(
  {
    query: t.String({ title: 'Query' }),
    results: t.Array(DocumentChunkWithScoreSchema, { title: 'Results' }),
  },
  { title: 'QueryResult' },
)

export const QueryResponseSchema = t.Object(
  { results: t.Array(QueryResultSchema, { title: 'Results' }) },
  { title: 'QueryResponse' },
)
