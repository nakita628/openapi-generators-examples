import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateWhatIfAnalysisRequestSchema,
  CreateWhatIfAnalysisResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateWhatIfAnalysisRouter = t.router({
  postXAmzTargetAmazonForecastCreateWhatIfAnalysis: t.procedure
    .input(CreateWhatIfAnalysisRequestSchema)
    .output(CreateWhatIfAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
