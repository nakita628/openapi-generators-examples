import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribePendingAggregationRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribePendingAggregationRequests: t.procedure
    .input(type({ 'Limit?': 'string', 'NextToken?': 'string' }))
    .output(DescribePendingAggregationRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
