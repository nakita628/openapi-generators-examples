import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDeviceStatusRequestSchema, UpdateDeviceStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatus: t.procedure
    .input(UpdateDeviceStatusRequestSchema)
    .output(UpdateDeviceStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
