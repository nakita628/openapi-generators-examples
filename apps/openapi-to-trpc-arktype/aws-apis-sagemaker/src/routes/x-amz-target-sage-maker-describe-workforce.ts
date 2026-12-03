import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeWorkforceRequestSchema, DescribeWorkforceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeWorkforceRouter = t.router({
  postXAmzTargetSageMakerDescribeWorkforce: t.procedure
    .input(DescribeWorkforceRequestSchema)
    .output(DescribeWorkforceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
