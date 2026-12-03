import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateLicenseManagerReportGeneratorRequestSchema,
  UpdateLicenseManagerReportGeneratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorRouter = t.router({
  postXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGenerator: t.procedure
    .input(UpdateLicenseManagerReportGeneratorRequestSchema)
    .output(UpdateLicenseManagerReportGeneratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
