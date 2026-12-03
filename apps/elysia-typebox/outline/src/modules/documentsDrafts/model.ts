import { t, type UnwrapSchema } from 'elysia'
import {
  DocumentSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../../components/schemas'

export const DocumentsDraftsModel = {
  documentsDraftsBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      collectionId: t.Optional(
        t.String({ format: 'uuid', description: 'A collection to search within' }),
      ),
      dateFilter: t.Optional(
        t.UnionEnum(['day', 'week', 'month', 'year'], {
          example: 'month',
          description:
            'Any documents that have not been updated within the specified period will be filtered out',
          default: undefined,
        }),
      ),
    }),
  ]),
  documentsDraftsResponse200: t.Object({
    data: t.Optional(t.Array(DocumentSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  documentsDraftsResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsDraftsModel = {
  [k in keyof typeof DocumentsDraftsModel]: UnwrapSchema<(typeof DocumentsDraftsModel)[k]>
}
