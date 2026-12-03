import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteDirectConnectGatewayRequestSchema,
  DeleteDirectConnectGatewayResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteDirectConnectGatewayRouter = t.router({
  postXAmzTargetOvertureServiceDeleteDirectConnectGateway: t.procedure
    .input(DeleteDirectConnectGatewayRequestSchema)
    .output(DeleteDirectConnectGatewayResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
