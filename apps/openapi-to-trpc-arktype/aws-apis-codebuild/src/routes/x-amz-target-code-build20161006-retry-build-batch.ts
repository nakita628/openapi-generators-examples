import { initTRPC, TRPCError } from '@trpc/server'
import { RetryBuildBatchInputSchema, RetryBuildBatchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006RetryBuildBatchRouter = t.router({
  postXAmzTargetCodeBuild20161006RetryBuildBatch: t.procedure
    .input(RetryBuildBatchInputSchema)
    .output(RetryBuildBatchOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
