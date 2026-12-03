import { initTRPC, TRPCError } from '@trpc/server'
import {
  SendSerialConsoleSSHPublicKeyRequestSchema,
  SendSerialConsoleSSHPublicKeyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyRouter = t.router({
  postXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKey: t.procedure
    .input(SendSerialConsoleSSHPublicKeyRequestSchema)
    .output(SendSerialConsoleSSHPublicKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
