import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeFleetAdvisorLsaAnalysisResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysis: t.procedure
    .input(type({ 'MaxRecords?': 'string', 'NextToken?': 'string' }))
    .output(DescribeFleetAdvisorLsaAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
