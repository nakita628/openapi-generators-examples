import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTunnelRequestSchema, DescribeTunnelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIoTSecuredTunnelingDescribeTunnelRouter = t.router({
  postXAmzTargetIoTSecuredTunnelingDescribeTunnel: t.procedure
    .input(DescribeTunnelRequestSchema)
    .output(DescribeTunnelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
