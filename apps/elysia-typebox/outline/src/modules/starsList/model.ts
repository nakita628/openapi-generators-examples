import { t, type UnwrapSchema } from 'elysia'
import {
  DocumentSchema,
  PaginationSchema,
  PolicySchema,
  StarSchema,
} from '../../components/schemas'

export const StarsListModel = {
  starsListResponse200: t.Object({
    data: t.Optional(
      t.Object({
        stars: t.Optional(t.Array(StarSchema)),
        documents: t.Optional(t.Array(DocumentSchema)),
      }),
    ),
    pagination: t.Optional(PaginationSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  starsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type StarsListModel = {
  [k in keyof typeof StarsListModel]: UnwrapSchema<(typeof StarsListModel)[k]>
}
