import { t, type UnwrapSchema } from 'elysia'
import {
  CommentSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../../components/schemas'

export const CommentsListModel = {
  commentsListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      documentId: t.Optional(
        t.String({ format: 'uuid', description: 'Filter to a specific document' }),
      ),
      collectionId: t.Optional(
        t.String({ format: 'uuid', description: 'Filter to a specific collection' }),
      ),
      includeAnchorText: t.Optional(
        t.Boolean({
          description:
            'Include the document text that the comment is anchored to, if any, in the response.',
        }),
      ),
    }),
  ]),
  commentsListResponse200: t.Object({
    data: t.Optional(t.Array(CommentSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  commentsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CommentsListModel = {
  [k in keyof typeof CommentsListModel]: UnwrapSchema<(typeof CommentsListModel)[k]>
}
