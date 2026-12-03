import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetCrawlersRequestSchema, BatchGetCrawlersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetCrawlersRouter = t.router({
  postXAmzTargetAWSGlueBatchGetCrawlers: t.procedure
    .input(BatchGetCrawlersRequestSchema)
    .output(BatchGetCrawlersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
