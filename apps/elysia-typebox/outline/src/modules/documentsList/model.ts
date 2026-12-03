import { t, type UnwrapSchema } from 'elysia'
import {
  DocumentSchema,
  DocumentFilterSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../../components/schemas'

export const DocumentsListModel = {
  documentsListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      filters: t.Optional(
        t.Array(DocumentFilterSchema, {
          description:
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
        }),
      ),
      collectionId: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        }),
      ),
      userId: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
          deprecated: true,
        }),
      ),
      backlinkDocumentId: t.Optional(t.String({ format: 'uuid' })),
      parentDocumentId: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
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
    }),
  ]),
  documentsListResponse200: t.Object({
    data: t.Optional(t.Array(DocumentSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  documentsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsListModel = {
  [k in keyof typeof DocumentsListModel]: UnwrapSchema<(typeof DocumentsListModel)[k]>
}
