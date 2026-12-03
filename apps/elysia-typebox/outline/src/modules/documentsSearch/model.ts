import { t, type UnwrapSchema } from 'elysia'
import {
  DocumentSchema,
  DocumentFilterSchema,
  PaginationSchema,
  PolicySchema,
} from '../../components/schemas'

export const DocumentsSearchModel = {
  documentsSearchBody: t.Intersect([
    PaginationSchema,
    t.Object({
      query: t.Optional(t.String({ example: 'hiring' })),
      filters: t.Optional(
        t.Array(DocumentFilterSchema, {
          description:
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
        }),
      ),
      userId: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        }),
      ),
      collectionId: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'A collection to search within. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        }),
      ),
      documentId: t.Optional(
        t.String({
          format: 'uuid',
          description: 'A document to search within. Deprecated – prefer the `filters` parameter.',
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
          example: 'month',
          description:
            'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
          deprecated: true,
          default: undefined,
        }),
      ),
      shareId: t.Optional(
        t.String({
          description: 'Filter results to the collection or document referenced by the shareId',
        }),
      ),
      snippetMinWords: t.Optional(
        t.Number({
          description: 'Minimum number of words to show in search result snippets',
          default: 20,
        }),
      ),
      snippetMaxWords: t.Optional(
        t.Number({
          description: 'Maximum number of words to show in search result snippets',
          default: 30,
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
  documentsSearchResponse200: t.Object({
    data: t.Optional(
      t.Array(
        t.Object({
          context: t.Optional(
            t.String({
              example: 'At Acme Inc our hiring practices are inclusive',
              description:
                'A short snippet of context from the document that includes the search query.',
            }),
          ),
          ranking: t.Optional(
            t.Number({
              format: 'float',
              example: 1.1844109,
              description: 'The ranking used to order search results based on relevance.',
            }),
          ),
          document: t.Optional(DocumentSchema),
        }),
      ),
    ),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  documentsSearchResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsSearchModel = {
  [k in keyof typeof DocumentsSearchModel]: UnwrapSchema<(typeof DocumentsSearchModel)[k]>
}
