import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateLicenseConfigurationRequestSchema,
  CreateLicenseConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateLicenseConfigurationRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateLicenseConfiguration: t.procedure
    .input(CreateLicenseConfigurationRequestSchema)
    .output(CreateLicenseConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
