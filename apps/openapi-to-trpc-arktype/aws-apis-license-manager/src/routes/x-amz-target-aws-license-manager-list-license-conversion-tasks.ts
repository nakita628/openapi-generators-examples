import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListLicenseConversionTasksRequestSchema,
  ListLicenseConversionTasksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListLicenseConversionTasksRouter = t.router({
  postXAmzTargetAWSLicenseManagerListLicenseConversionTasks: t.procedure
    .input(ListLicenseConversionTasksRequestSchema)
    .output(ListLicenseConversionTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
