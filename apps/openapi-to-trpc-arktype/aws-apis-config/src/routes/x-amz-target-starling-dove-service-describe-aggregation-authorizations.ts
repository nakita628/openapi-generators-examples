import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeAggregationAuthorizationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizations: t.procedure
    .input(type({ 'Limit?': 'string', 'NextToken?': 'string' }))
    .output(DescribeAggregationAuthorizationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
