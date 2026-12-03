import { initTRPC, TRPCError } from '@trpc/server'
import { CreateBGPPeerRequestSchema, CreateBGPPeerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateBGPPeerRouter = t.router({
  postXAmzTargetOvertureServiceCreateBGPPeer: t.procedure
    .input(CreateBGPPeerRequestSchema)
    .output(CreateBGPPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
