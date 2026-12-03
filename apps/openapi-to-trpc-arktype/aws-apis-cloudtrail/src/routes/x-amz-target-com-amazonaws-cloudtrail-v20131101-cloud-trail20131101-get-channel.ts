import { initTRPC, TRPCError } from '@trpc/server'
import { GetChannelRequestSchema, GetChannelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetChannelRouter = t.router(
  {
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetChannel: t.procedure
      .input(GetChannelRequestSchema)
      .output(GetChannelResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
