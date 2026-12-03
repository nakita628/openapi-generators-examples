import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListEventDataStoresResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStoresRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStores: t.procedure
      .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
      .output(ListEventDataStoresResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
