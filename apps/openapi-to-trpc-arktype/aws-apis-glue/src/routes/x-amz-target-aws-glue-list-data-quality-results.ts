import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataQualityResultFilterCriteriaSchema,
  ListDataQualityResultsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDataQualityResultsRouter = t.router({
  postXAmzTargetAWSGlueListDataQualityResults: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(DataQualityResultFilterCriteriaSchema).and(
          type('unknown').describe('The filter criteria.'),
        ),
      }),
    )
    .output(ListDataQualityResultsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
