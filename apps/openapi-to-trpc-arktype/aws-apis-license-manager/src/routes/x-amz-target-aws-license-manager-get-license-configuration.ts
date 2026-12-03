import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetLicenseConfigurationRequestSchema,
  GetLicenseConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetLicenseConfigurationRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetLicenseConfiguration: t.procedure
    .input(GetLicenseConfigurationRequestSchema)
    .output(GetLicenseConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
