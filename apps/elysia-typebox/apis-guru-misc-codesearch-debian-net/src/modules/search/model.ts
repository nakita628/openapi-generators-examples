import { t, type UnwrapSchema } from 'elysia'
import { SearchResultSchema } from '../../components/schemas'

export const SearchModel = {
  searchQuery: t.Object({
    query: t.String(),
    match_mode: t.Optional(t.UnionEnum(['literal', 'regexp'], { default: 'regexp' })),
  }),
  searchResponse200: t.Array(SearchResultSchema),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
