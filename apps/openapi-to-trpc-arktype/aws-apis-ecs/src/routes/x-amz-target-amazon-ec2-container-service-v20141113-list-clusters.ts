import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListClustersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListClustersRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListClusters: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListClustersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
