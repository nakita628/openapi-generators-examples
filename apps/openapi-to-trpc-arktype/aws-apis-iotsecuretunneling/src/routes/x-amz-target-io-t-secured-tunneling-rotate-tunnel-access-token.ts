import { initTRPC, TRPCError } from '@trpc/server'
import {
  RotateTunnelAccessTokenRequestSchema,
  RotateTunnelAccessTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenRouter = t.router({
  postXAmzTargetIoTSecuredTunnelingRotateTunnelAccessToken: t.procedure
    .input(RotateTunnelAccessTokenRequestSchema)
    .output(RotateTunnelAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
