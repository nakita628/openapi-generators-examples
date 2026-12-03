import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetReportsInputSchema, BatchGetReportsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006BatchGetReportsRouter = t.router({
  postXAmzTargetCodeBuild20161006BatchGetReports: t.procedure
    .input(BatchGetReportsInputSchema)
    .output(BatchGetReportsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
