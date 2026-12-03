import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

const t = initTRPC.create()

export const contentproSimilarTextRouter = t.router({
  postContentproSimilarText: t.procedure
    .input(type({ text: type('string').describe('Any piece of text') }))
    .output(
      type({
        'calls_per_month?': 'string',
        'count_remaining?': 'string',
        'data?': type(
          type({
            'article?': ArticleSchema,
            'company?': ContentProCompanySchema,
            'snippets?': ContentProSnippetsSchema,
          }),
        ).array(),
        'renewal_date?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
