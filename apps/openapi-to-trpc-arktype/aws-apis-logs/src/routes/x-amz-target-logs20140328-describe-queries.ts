import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeQueriesRequestSchema, DescribeQueriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeQueriesRouter = t.router({
  postXAmzTargetLogs20140328DescribeQueries: t.procedure
    .input(DescribeQueriesRequestSchema)
    .output(DescribeQueriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
