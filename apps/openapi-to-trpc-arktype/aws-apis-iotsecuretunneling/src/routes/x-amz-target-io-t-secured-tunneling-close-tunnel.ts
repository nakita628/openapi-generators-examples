import { initTRPC, TRPCError } from '@trpc/server'
import { CloseTunnelRequestSchema, CloseTunnelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIoTSecuredTunnelingCloseTunnelRouter = t.router({
  postXAmzTargetIoTSecuredTunnelingCloseTunnel: t.procedure
    .input(CloseTunnelRequestSchema)
    .output(CloseTunnelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
