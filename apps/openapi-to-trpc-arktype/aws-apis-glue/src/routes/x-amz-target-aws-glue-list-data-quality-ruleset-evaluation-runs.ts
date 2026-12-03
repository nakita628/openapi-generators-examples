import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataQualityRulesetEvaluationRunFilterSchema,
  ListDataQualityRulesetEvaluationRunsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsRouter = t.router({
  postXAmzTargetAWSGlueListDataQualityRulesetEvaluationRuns: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(DataQualityRulesetEvaluationRunFilterSchema).and(
          type('unknown').describe('The filter criteria.'),
        ),
      }),
    )
    .output(ListDataQualityRulesetEvaluationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
