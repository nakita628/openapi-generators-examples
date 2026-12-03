import { initTRPC, TRPCError } from '@trpc/server'
import { PutEventSelectorsRequestSchema, PutEventSelectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutEventSelectorsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutEventSelectors: t.procedure
      .input(PutEventSelectorsRequestSchema)
      .output(PutEventSelectorsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
