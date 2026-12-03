import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeHsmRequestSchema, DescribeHsmResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceDescribeHsmRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceDescribeHsm: t.procedure
    .input(DescribeHsmRequestSchema)
    .output(DescribeHsmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
