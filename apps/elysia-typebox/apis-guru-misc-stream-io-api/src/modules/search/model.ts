import { t, type UnwrapSchema } from 'elysia'
import { SearchRequestSchema } from '../../components/schemas'

export const SearchModel = {
  SearchQuery: t.Object({ payload: t.Optional(SearchRequestSchema) }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
