import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListResourceEvaluationsResponseSchema,
  ResourceEvaluationFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListResourceEvaluationsRouter = t.router({
  postXAmzTargetStarlingDoveServiceListResourceEvaluations: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'Filters?': type(ResourceEvaluationFiltersSchema).and(
          type('unknown').describe('Returns a <code>ResourceEvaluationFilters</code> object.'),
        ),
      }),
    )
    .output(ListResourceEvaluationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
