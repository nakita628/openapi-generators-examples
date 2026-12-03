import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteExplainabilityRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteExplainabilityRouter = t.router({
  postXAmzTargetAmazonForecastDeleteExplainability: t.procedure
    .input(DeleteExplainabilityRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
