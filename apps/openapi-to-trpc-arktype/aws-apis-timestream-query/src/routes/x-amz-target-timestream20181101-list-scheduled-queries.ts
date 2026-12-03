import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListScheduledQueriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListScheduledQueriesRouter = t.router({
  postXAmzTargetTimestream20181101ListScheduledQueries: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListScheduledQueriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
