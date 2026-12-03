import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeUserRequestSchema, DescribeUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeUserRouter = t.router({
  postXAmzTargetTransferServiceDescribeUser: t.procedure
    .input(DescribeUserRequestSchema)
    .output(DescribeUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
