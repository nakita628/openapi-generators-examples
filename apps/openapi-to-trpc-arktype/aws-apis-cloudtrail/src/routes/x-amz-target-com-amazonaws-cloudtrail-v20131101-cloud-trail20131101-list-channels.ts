import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannelsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannels: t.procedure
      .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
      .output(ListChannelsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
