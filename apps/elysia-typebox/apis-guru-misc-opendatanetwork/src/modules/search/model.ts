import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  GetDatasetsQuery: t.Object({
    entity_id: t.Optional(t.String()),
    dataset_id: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 10 })),
    offset: t.Optional(t.Number()),
    app_token: t.Optional(t.String()),
  }),
  GetDatasetsHeaders: t.Object({ 'x-app-token': t.Optional(t.String()) }),
  GetQuestionsQuery: t.Object({
    query: t.String(),
    limit: t.Optional(t.Number({ default: 10 })),
    offset: t.Optional(t.Number()),
    app_token: t.Optional(t.String()),
  }),
  GetQuestionsHeaders: t.Object({ 'x-app-token': t.Optional(t.String()) }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
