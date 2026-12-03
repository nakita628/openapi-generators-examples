import { t, type UnwrapSchema } from 'elysia'
import {
  ArticleSchema,
  ContentProCompanySchema,
  ContentProSnippetsSchema,
} from '../../components/schemas'

export const ContentproSearchModel = {
  getContentproSearchQuery: t.Object({ terms: t.String() }),
  getContentproSearchResponse200: t.Object({
    calls_per_month: t.Optional(t.String()),
    count_remaining: t.Optional(t.String()),
    data: t.Optional(
      t.Array(
        t.Object({
          article: t.Optional(ArticleSchema),
          company: t.Optional(ContentProCompanySchema),
          snippets: t.Optional(ContentProSnippetsSchema),
        }),
      ),
    ),
    renewal_date: t.Optional(t.String()),
  }),
} as const

export type ContentproSearchModel = {
  [k in keyof typeof ContentproSearchModel]: UnwrapSchema<(typeof ContentproSearchModel)[k]>
}
