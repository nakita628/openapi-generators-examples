import { t, type UnwrapSchema } from 'elysia'
import {
  ArticleSchema,
  ContentProCompanySchema,
  ContentProSnippetsSchema,
} from '../../components/schemas'

export const ContentproSimilarTextModel = {
  postContentproSimilarTextBody: t.Object({ text: t.String({ description: 'Any piece of text' }) }),
  postContentproSimilarTextResponse200: t.Object({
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

export type ContentproSimilarTextModel = {
  [k in keyof typeof ContentproSimilarTextModel]: UnwrapSchema<
    (typeof ContentproSimilarTextModel)[k]
  >
}
