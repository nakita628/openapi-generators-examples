import { t, type UnwrapSchema } from 'elysia'
import { SimilarCompanySearchSchema } from '../../components/schemas'

export const SearchModel = {
  getSearchQuery: t.Object({ terms: t.String(), page: t.Optional(t.String({ default: '0' })) }),
  getSearchResponse200: t.Object({
    calls_per_month: t.Optional(t.String()),
    companies: t.Optional(t.Array(SimilarCompanySearchSchema)),
    count_remaining: t.Optional(t.String()),
    renewal_date: t.Optional(t.String()),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
