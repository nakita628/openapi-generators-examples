import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTrailsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrailsRouter = t.router(
  {
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrails: t.procedure
      .input(type({ 'NextToken?': 'string' }))
      .output(ListTrailsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
