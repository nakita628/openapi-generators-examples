import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeEventTopicsRequestSchema, DescribeEventTopicsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeEventTopicsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeEventTopics: t.procedure
    .input(DescribeEventTopicsRequestSchema)
    .output(DescribeEventTopicsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
