import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeReportDefinitionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsRouter = t.router({
  postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitions: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(DescribeReportDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
