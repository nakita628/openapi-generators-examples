import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListClustersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListClustersRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListClusters: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListClustersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
