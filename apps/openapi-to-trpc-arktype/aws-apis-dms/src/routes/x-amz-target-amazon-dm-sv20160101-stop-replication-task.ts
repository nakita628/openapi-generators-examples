import { initTRPC, TRPCError } from '@trpc/server'
import { StopReplicationTaskMessageSchema, StopReplicationTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101StopReplicationTaskRouter = t.router({
  postXAmzTargetAmazonDMSv20160101StopReplicationTask: t.procedure
    .input(StopReplicationTaskMessageSchema)
    .output(StopReplicationTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
