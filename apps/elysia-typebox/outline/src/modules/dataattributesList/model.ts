import { t, type UnwrapSchema } from 'elysia'
import { DataAttributeSchema, PaginationSchema, SortingSchema } from '../../components/schemas'

export const DataattributesListModel = {
  dataAttributesListBody: t.Intersect([PaginationSchema, SortingSchema]),
  dataAttributesListResponse200: t.Object({
    data: t.Optional(t.Array(DataAttributeSchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  dataAttributesListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DataattributesListModel = {
  [k in keyof typeof DataattributesListModel]: UnwrapSchema<(typeof DataattributesListModel)[k]>
}
