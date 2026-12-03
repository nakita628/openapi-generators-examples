import { initTRPC, TRPCError } from '@trpc/server'
import { AdminListDevicesRequestSchema, AdminListDevicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevices: t.procedure
    .input(AdminListDevicesRequestSchema)
    .output(AdminListDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
