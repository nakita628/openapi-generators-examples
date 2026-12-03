import { initTRPC, TRPCError } from '@trpc/server'
import { StartFHIRImportJobRequestSchema, StartFHIRImportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeStartFHIRImportJobRouter = t.router({
  postXAmzTargetHealthLakeStartFHIRImportJob: t.procedure
    .input(StartFHIRImportJobRequestSchema)
    .output(StartFHIRImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
