import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  searchQuery: t.Object({
    query: t.String({ example: 'nano banana' }),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50, example: 10, default: 20 })),
  }),
  searchResponse400: t.Object({
    detail: t.Optional(t.String({ example: 'Query parameter "query" is required' })),
  }),
  searchResponse500: t.Object({
    detail: t.Optional(t.String({ example: 'Search service error' })),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
