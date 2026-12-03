import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

const t = initTRPC.create()

export const contentproSearchRouter = t.router({
  getContentproSearch: t.procedure
    .input(
      type({
        terms: type({
          'link?': type('string').describe(
            'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
          ),
          terms: 'unknown',
        }),
      }),
    )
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
