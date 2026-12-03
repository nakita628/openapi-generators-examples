import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  JobStateSchema,
  ListCodeReviewsResponseSchema,
  NameSchema,
  ProviderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const codereviewsTypeRouter = t.router({
  getCodereviewsType: t.procedure
    .input(
      type({
        'ProviderTypes?': type(type(ProviderTypeSchema).array()).and(type('1 <= unknown[] <= 3')),
        'States?': type(type(JobStateSchema).array()).and(type('1 <= unknown[] <= 3')),
        'RepositoryNames?': type(type(NameSchema).array()).and(type('1 <= unknown[] <= 100')),
        Type: "'PullRequest' | 'RepositoryAnalysis'",
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(ListCodeReviewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
