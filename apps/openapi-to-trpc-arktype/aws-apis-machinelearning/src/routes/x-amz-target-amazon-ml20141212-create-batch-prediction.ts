import { initTRPC, TRPCError } from '@trpc/server'
import { CreateBatchPredictionInputSchema, CreateBatchPredictionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateBatchPredictionRouter = t.router({
  postXAmzTargetAmazonML20141212CreateBatchPrediction: t.procedure
    .input(CreateBatchPredictionInputSchema)
    .output(CreateBatchPredictionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
