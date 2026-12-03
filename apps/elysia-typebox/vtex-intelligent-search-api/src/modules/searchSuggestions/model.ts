import { t, type UnwrapSchema } from 'elysia'

export const SearchSuggestionsModel = {
  getSearch_suggestionsQuery: t.Object({
    query: t.Optional(t.String()),
    locale: t.Optional(t.Union([t.String(), t.Null()])),
  }),
} as const

export type SearchSuggestionsModel = {
  [k in keyof typeof SearchSuggestionsModel]: UnwrapSchema<(typeof SearchSuggestionsModel)[k]>
}
