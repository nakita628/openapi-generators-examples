import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDirectConnectGatewaysRequestSchema,
  DescribeDirectConnectGatewaysResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeDirectConnectGatewaysRouter = t.router({
  postXAmzTargetOvertureServiceDescribeDirectConnectGateways: t.procedure
    .input(DescribeDirectConnectGatewaysRequestSchema)
    .output(DescribeDirectConnectGatewaysResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
