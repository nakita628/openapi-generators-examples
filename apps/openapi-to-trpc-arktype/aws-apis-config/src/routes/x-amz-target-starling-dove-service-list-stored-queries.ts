import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListStoredQueriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListStoredQueriesRouter = t.router({
  postXAmzTargetStarlingDoveServiceListStoredQueries: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListStoredQueriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
