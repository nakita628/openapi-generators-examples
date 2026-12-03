import { initTRPC, TRPCError } from '@trpc/server'
import { StartFHIRExportJobRequestSchema, StartFHIRExportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeStartFHIRExportJobRouter = t.router({
  postXAmzTargetHealthLakeStartFHIRExportJob: t.procedure
    .input(StartFHIRExportJobRequestSchema)
    .output(StartFHIRExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
