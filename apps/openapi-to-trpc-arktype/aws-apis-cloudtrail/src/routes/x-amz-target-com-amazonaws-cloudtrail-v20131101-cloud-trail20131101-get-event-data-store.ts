import { initTRPC, TRPCError } from '@trpc/server'
import { GetEventDataStoreRequestSchema, GetEventDataStoreResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventDataStoreRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventDataStore: t.procedure
      .input(GetEventDataStoreRequestSchema)
      .output(GetEventDataStoreResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
