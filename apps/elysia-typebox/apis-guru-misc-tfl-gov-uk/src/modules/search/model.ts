import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  Search_GetQuery: t.Object({ query: t.String() }),
  Search_BusSchedulesQuery: t.Object({ query: t.String() }),
  Search_MetaCategoriesResponse200: t.Array(t.String()),
  Search_MetaSearchProvidersResponse200: t.Array(t.String()),
  Search_MetaSortsResponse200: t.Array(t.String()),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
