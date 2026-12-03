import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBatchPredictionInputSchema, DeleteBatchPredictionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DeleteBatchPredictionRouter = t.router({
  postXAmzTargetAmazonML20141212DeleteBatchPrediction: t.procedure
    .input(DeleteBatchPredictionInputSchema)
    .output(DeleteBatchPredictionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
