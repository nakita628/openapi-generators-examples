import { initTRPC, TRPCError } from '@trpc/server'
import { OpenTunnelRequestSchema, OpenTunnelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIoTSecuredTunnelingOpenTunnelRouter = t.router({
  postXAmzTargetIoTSecuredTunnelingOpenTunnel: t.procedure
    .input(OpenTunnelRequestSchema)
    .output(OpenTunnelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
