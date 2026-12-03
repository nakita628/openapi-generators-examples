import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  searchCategoriesQuery: t.Object({
    query: t.String(),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
  searchChannelsQuery: t.Object({
    query: t.String(),
    live_only: t.Optional(t.Boolean()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
