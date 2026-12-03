import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePredictorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeletePredictorRouter = t.router({
  postXAmzTargetAmazonForecastDeletePredictor: t.procedure
    .input(DeletePredictorRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
