import { t, type UnwrapSchema } from 'elysia'

export const EventItemModel = {
  getEventItemsQuery: t.Object({
    category_ids: t.Optional(t.String()),
    delivery_country: t.Optional(t.String()),
    event_ids: t.String(),
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  getEventItemsHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
} as const

export type EventItemModel = {
  [k in keyof typeof EventItemModel]: UnwrapSchema<(typeof EventItemModel)[k]>
}
