import { initTRPC, TRPCError } from '@trpc/server'
import { RunFleetAdvisorLsaAnalysisResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisRouter = t.router({
  postXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysis: t.procedure
    .output(RunFleetAdvisorLsaAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
