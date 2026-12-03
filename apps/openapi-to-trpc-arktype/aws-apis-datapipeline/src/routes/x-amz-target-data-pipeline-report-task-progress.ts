import { initTRPC, TRPCError } from '@trpc/server'
import { ReportTaskProgressInputSchema, ReportTaskProgressOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineReportTaskProgressRouter = t.router({
  postXAmzTargetDataPipelineReportTaskProgress: t.procedure
    .input(ReportTaskProgressInputSchema)
    .output(ReportTaskProgressOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
