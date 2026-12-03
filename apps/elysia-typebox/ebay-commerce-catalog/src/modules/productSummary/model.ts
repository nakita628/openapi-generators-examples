import { t, type UnwrapSchema } from 'elysia'

export const ProductSummaryModel = {
  searchQuery: t.Object({
    aspect_filter: t.Optional(t.String()),
    category_ids: t.Optional(t.String()),
    fieldgroups: t.Optional(t.String()),
    gtin: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    mpn: t.Optional(t.String()),
    offset: t.Optional(t.String()),
    q: t.Optional(t.String()),
  }),
  searchHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.Optional(t.String()) }),
} as const

export type ProductSummaryModel = {
  [k in keyof typeof ProductSummaryModel]: UnwrapSchema<(typeof ProductSummaryModel)[k]>
}
