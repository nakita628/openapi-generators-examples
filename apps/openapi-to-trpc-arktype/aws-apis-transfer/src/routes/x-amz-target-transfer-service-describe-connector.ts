import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeConnectorRequestSchema, DescribeConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeConnectorRouter = t.router({
  postXAmzTargetTransferServiceDescribeConnector: t.procedure
    .input(DescribeConnectorRequestSchema)
    .output(DescribeConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
