import { initTRPC, TRPCError } from '@trpc/server'
import { GetServiceSettingsRequestSchema, GetServiceSettingsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetServiceSettingsRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetServiceSettings: t.procedure
    .input(GetServiceSettingsRequestSchema)
    .output(GetServiceSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
