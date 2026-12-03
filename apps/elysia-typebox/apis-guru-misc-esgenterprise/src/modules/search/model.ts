import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  getSearchQuery: t.Object({ q: t.String() }),
  getSearchResponse200: t.Object({
    company_name: t.Optional(t.String()),
    environment_score: t.Optional(t.Number({ format: 'double' })),
    governance_score: t.Optional(t.Number({ format: 'double' })),
    last_processing_date: t.Optional(t.Date()),
    social_score: t.Optional(t.Number({ format: 'double' })),
    total: t.Optional(t.Number({ format: 'double' })),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
