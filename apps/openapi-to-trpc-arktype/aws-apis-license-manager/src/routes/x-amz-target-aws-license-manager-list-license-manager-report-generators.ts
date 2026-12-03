import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListLicenseManagerReportGeneratorsRequestSchema,
  ListLicenseManagerReportGeneratorsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsRouter = t.router({
  postXAmzTargetAWSLicenseManagerListLicenseManagerReportGenerators: t.procedure
    .input(ListLicenseManagerReportGeneratorsRequestSchema)
    .output(ListLicenseManagerReportGeneratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
