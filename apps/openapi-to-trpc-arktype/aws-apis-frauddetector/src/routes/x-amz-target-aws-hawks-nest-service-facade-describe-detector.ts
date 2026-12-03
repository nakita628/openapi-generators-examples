import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDetectorRequestSchema, DescribeDetectorResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDescribeDetectorRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDescribeDetector: t.procedure
    .input(DescribeDetectorRequestSchema)
    .output(DescribeDetectorResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
