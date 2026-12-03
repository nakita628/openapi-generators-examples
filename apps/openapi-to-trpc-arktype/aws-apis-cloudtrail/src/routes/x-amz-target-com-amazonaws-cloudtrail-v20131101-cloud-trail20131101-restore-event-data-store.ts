import { initTRPC, TRPCError } from '@trpc/server'
import {
  RestoreEventDataStoreRequestSchema,
  RestoreEventDataStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RestoreEventDataStoreRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RestoreEventDataStore:
      t.procedure
        .input(RestoreEventDataStoreRequestSchema)
        .output(RestoreEventDataStoreResponseSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
