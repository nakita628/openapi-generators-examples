import { t, type UnwrapSchema } from 'elysia'

export const AutocompleteSuggestionsModel = {
  getAutocomplete_suggestionsQuery: t.Object({
    query: t.Optional(t.String()),
    locale: t.Optional(t.Union([t.String(), t.Null()])),
  }),
} as const

export type AutocompleteSuggestionsModel = {
  [k in keyof typeof AutocompleteSuggestionsModel]: UnwrapSchema<
    (typeof AutocompleteSuggestionsModel)[k]
  >
}
