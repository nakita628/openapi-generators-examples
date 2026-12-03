import { initTRPC, TRPCError } from '@trpc/server'
import { ConnectionsSchema, DescribeConnectionsOnInterconnectRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeConnectionsOnInterconnectRouter = t.router({
  postXAmzTargetOvertureServiceDescribeConnectionsOnInterconnect: t.procedure
    .input(DescribeConnectionsOnInterconnectRequestSchema)
    .output(ConnectionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
