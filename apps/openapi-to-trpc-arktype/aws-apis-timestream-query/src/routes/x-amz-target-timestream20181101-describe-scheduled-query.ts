import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeScheduledQueryRequestSchema,
  DescribeScheduledQueryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DescribeScheduledQueryRouter = t.router({
  postXAmzTargetTimestream20181101DescribeScheduledQuery: t.procedure
    .input(DescribeScheduledQueryRequestSchema)
    .output(DescribeScheduledQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
