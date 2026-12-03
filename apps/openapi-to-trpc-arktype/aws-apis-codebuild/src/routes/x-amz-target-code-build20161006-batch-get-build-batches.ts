import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetBuildBatchesInputSchema, BatchGetBuildBatchesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006BatchGetBuildBatchesRouter = t.router({
  postXAmzTargetCodeBuild20161006BatchGetBuildBatches: t.procedure
    .input(BatchGetBuildBatchesInputSchema)
    .output(BatchGetBuildBatchesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
