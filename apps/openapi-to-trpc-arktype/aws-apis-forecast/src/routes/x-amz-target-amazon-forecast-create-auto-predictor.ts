import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAutoPredictorRequestSchema, CreateAutoPredictorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateAutoPredictorRouter = t.router({
  postXAmzTargetAmazonForecastCreateAutoPredictor: t.procedure
    .input(CreateAutoPredictorRequestSchema)
    .output(CreateAutoPredictorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
