import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeProfileRequestSchema, DescribeProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeProfileRouter = t.router({
  postXAmzTargetTransferServiceDescribeProfile: t.procedure
    .input(DescribeProfileRequestSchema)
    .output(DescribeProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
