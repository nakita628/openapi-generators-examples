import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataQualityRuleRecommendationRunFilterSchema,
  ListDataQualityRuleRecommendationRunsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDataQualityRuleRecommendationRunsRouter = t.router({
  postXAmzTargetAWSGlueListDataQualityRuleRecommendationRuns: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(DataQualityRuleRecommendationRunFilterSchema).and(
          type('unknown').describe('The filter criteria.'),
        ),
      }),
    )
    .output(ListDataQualityRuleRecommendationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
