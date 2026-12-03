import { initTRPC, TRPCError } from '@trpc/server'
import { SendSSHPublicKeyRequestSchema, SendSSHPublicKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyRouter = t.router({
  postXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKey: t.procedure
    .input(SendSSHPublicKeyRequestSchema)
    .output(SendSSHPublicKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
