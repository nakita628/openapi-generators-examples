import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExtendLicenseConsumptionRequestSchema,
  ExtendLicenseConsumptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerExtendLicenseConsumptionRouter = t.router({
  postXAmzTargetAWSLicenseManagerExtendLicenseConsumption: t.procedure
    .input(ExtendLicenseConsumptionRequestSchema)
    .output(ExtendLicenseConsumptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
