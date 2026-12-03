import { t, type UnwrapSchema } from 'elysia'
import { FieldSchema } from '../../components/schemas'

export const SearchModel = {
  getSearchV1FieldsQuery: t.Object({ callback: t.Optional(t.String()) }),
  getSearchV1FieldsResponse200: t.Array(FieldSchema),
  getSearchV1OrganicQuery: t.Object({
    q: t.Optional(t.String()),
    field: t.Optional(t.String({ minLength: 1, maxLength: 250, default: 'identifier' })),
    size: t.Optional(t.Integer({ minimum: 10, maximum: 10000, default: 1000 })),
    total_only: t.Optional(t.Boolean({ default: false })),
    callback: t.Optional(t.String()),
  }),
  getSearchV1ScrapeQuery: t.Object({
    q: t.Optional(t.String()),
    field: t.Optional(t.String({ minLength: 1, maxLength: 250, default: 'identifier' })),
    sort: t.Optional(t.String({ minLength: 5, maxLength: 250 })),
    size: t.Optional(t.Integer({ minimum: 10, maximum: 10000, default: 1000 })),
    cursor: t.Optional(t.String()),
    total_only: t.Optional(t.Boolean({ default: false })),
    callback: t.Optional(t.String()),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
