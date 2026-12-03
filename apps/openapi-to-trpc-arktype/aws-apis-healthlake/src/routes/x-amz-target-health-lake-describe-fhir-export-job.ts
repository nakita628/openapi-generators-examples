import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFHIRExportJobRequestSchema,
  DescribeFHIRExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeDescribeFHIRExportJobRouter = t.router({
  postXAmzTargetHealthLakeDescribeFHIRExportJob: t.procedure
    .input(DescribeFHIRExportJobRequestSchema)
    .output(DescribeFHIRExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
