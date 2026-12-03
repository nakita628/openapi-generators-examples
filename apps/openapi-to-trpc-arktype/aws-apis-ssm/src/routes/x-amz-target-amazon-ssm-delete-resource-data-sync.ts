import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteResourceDataSyncRequestSchema,
  DeleteResourceDataSyncResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteResourceDataSyncRouter = t.router({
  postXAmzTargetAmazonSSMDeleteResourceDataSync: t.procedure
    .input(DeleteResourceDataSyncRequestSchema)
    .output(DeleteResourceDataSyncResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
