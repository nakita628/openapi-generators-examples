import { initTRPC, TRPCError } from '@trpc/server'
import { GetLicenseRequestSchema, GetLicenseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetLicenseRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetLicense: t.procedure
    .input(GetLicenseRequestSchema)
    .output(GetLicenseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
