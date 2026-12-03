import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteVpcConnectorRequestSchema, DeleteVpcConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDeleteVpcConnectorRouter = t.router({
  postXAmzTargetAppRunnerDeleteVpcConnector: t.procedure
    .input(DeleteVpcConnectorRequestSchema)
    .output(DeleteVpcConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
