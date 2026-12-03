import { t, type UnwrapSchema } from 'elysia'

export const SuggestModel = {
  GetSuggestionsParams: t.Object({
    type: t.UnionEnum(['entity', 'category', 'publisher', 'dataset', 'question'], {
      default: undefined,
    }),
  }),
  GetSuggestionsQuery: t.Object({
    query: t.String(),
    limit: t.Optional(t.Number({ default: 5 })),
    variable_id: t.Optional(t.String()),
    app_token: t.Optional(t.String()),
  }),
  GetSuggestionsHeaders: t.Object({ 'x-app-token': t.Optional(t.String()) }),
} as const

export type SuggestModel = {
  [k in keyof typeof SuggestModel]: UnwrapSchema<(typeof SuggestModel)[k]>
}
