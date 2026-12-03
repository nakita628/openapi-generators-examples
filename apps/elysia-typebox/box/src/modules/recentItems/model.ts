import { t, type UnwrapSchema } from 'elysia'

export const RecentItemsModel = {
  get_recent_itemsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    marker: t.Optional(t.String()),
  }),
} as const

export type RecentItemsModel = {
  [k in keyof typeof RecentItemsModel]: UnwrapSchema<(typeof RecentItemsModel)[k]>
}
