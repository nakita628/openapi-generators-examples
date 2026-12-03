import { t, type UnwrapSchema } from 'elysia'
import {
  PaginationSchema,
  PolicySchema,
  SortingSchema,
  TemplateSchema,
} from '../../components/schemas'

export const TemplatesListModel = {
  templatesListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      collectionId: t.Optional(
        t.String({ format: 'uuid', description: 'Optionally filter to a specific collection' }),
      ),
      query: t.Optional(t.String({ description: 'Search query to filter templates by title' })),
    }),
  ]),
  templatesListResponse200: t.Object({
    data: t.Optional(t.Array(TemplateSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  templatesListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type TemplatesListModel = {
  [k in keyof typeof TemplatesListModel]: UnwrapSchema<(typeof TemplatesListModel)[k]>
}
