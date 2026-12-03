import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAutoMLJobRequestSchema, DescribeAutoMLJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeAutoMLJobRouter = t.router({
  postXAmzTargetSageMakerDescribeAutoMLJob: t.procedure
    .input(DescribeAutoMLJobRequestSchema)
    .output(DescribeAutoMLJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
