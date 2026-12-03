import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateResourceDataSyncRequestSchema,
  UpdateResourceDataSyncResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateResourceDataSyncRouter = t.router({
  postXAmzTargetAmazonSSMUpdateResourceDataSync: t.procedure
    .input(UpdateResourceDataSyncRequestSchema)
    .output(UpdateResourceDataSyncResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
