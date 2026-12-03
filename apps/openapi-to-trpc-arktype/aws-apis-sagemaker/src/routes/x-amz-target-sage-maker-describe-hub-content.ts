import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeHubContentRequestSchema, DescribeHubContentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeHubContentRouter = t.router({
  postXAmzTargetSageMakerDescribeHubContent: t.procedure
    .input(DescribeHubContentRequestSchema)
    .output(DescribeHubContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
