import { t, type UnwrapSchema } from 'elysia'
import {
  DocumentSchema,
  DocumentFilterSchema,
  PaginationSchema,
  PolicySchema,
} from '../../components/schemas'

export const DocumentsSearchTitlesModel = {
  documentsSearchTitlesBody: t.Intersect([
    PaginationSchema,
    t.Object({
      query: t.String({ description: 'Search query to match against document titles' }),
      filters: t.Optional(
        t.Array(DocumentFilterSchema, {
          description:
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
        }),
      ),
      collectionId: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        }),
      ),
      userId: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Filter results based on user. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        }),
      ),
      documentId: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        }),
      ),
      statusFilter: t.Optional(
        t.Array(t.UnionEnum(['draft', 'archived', 'published'], { default: undefined }), {
          description:
            'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        }),
      ),
      dateFilter: t.Optional(
        t.UnionEnum(['day', 'week', 'month', 'year'], {
          description:
            'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
          deprecated: true,
          default: undefined,
        }),
      ),
      shareId: t.Optional(
        t.String({
          description: 'Filter results for the collection or document referenced by the shareId',
        }),
      ),
      sort: t.Optional(
        t.UnionEnum(['relevance', 'createdAt', 'updatedAt', 'title'], {
          description: 'Specifies the attributes by which search results will be sorted',
          default: undefined,
        }),
      ),
      direction: t.Optional(
        t.UnionEnum(['ASC', 'DESC'], {
          description: 'Specifies the sort order with respect to sort field',
          default: undefined,
        }),
      ),
    }),
  ]),
  documentsSearchTitlesResponse200: t.Object({
    data: t.Optional(t.Array(DocumentSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  documentsSearchTitlesResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsSearchTitlesModel = {
  [k in keyof typeof DocumentsSearchTitlesModel]: UnwrapSchema<
    (typeof DocumentsSearchTitlesModel)[k]
  >
}
