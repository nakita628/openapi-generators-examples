import { t, type UnwrapSchema } from 'elysia'

export const DealItemModel = {
  getDealItemsQuery: t.Object({
    category_ids: t.Optional(t.String()),
    commissionable: t.Optional(t.String()),
    delivery_country: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  getDealItemsHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
} as const

export type DealItemModel = {
  [k in keyof typeof DealItemModel]: UnwrapSchema<(typeof DealItemModel)[k]>
}
