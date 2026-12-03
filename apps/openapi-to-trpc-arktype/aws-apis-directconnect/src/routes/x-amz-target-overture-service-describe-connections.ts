import { initTRPC, TRPCError } from '@trpc/server'
import { ConnectionsSchema, DescribeConnectionsRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeConnectionsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeConnections: t.procedure
    .input(DescribeConnectionsRequestSchema)
    .output(ConnectionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
