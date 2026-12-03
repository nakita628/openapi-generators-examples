import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteReportInputSchema, DeleteReportOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteReportRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteReport: t.procedure
    .input(DeleteReportInputSchema)
    .output(DeleteReportOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
