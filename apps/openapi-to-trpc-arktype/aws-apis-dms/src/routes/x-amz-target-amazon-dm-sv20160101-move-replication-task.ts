import { initTRPC, TRPCError } from '@trpc/server'
import { MoveReplicationTaskMessageSchema, MoveReplicationTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101MoveReplicationTaskRouter = t.router({
  postXAmzTargetAmazonDMSv20160101MoveReplicationTask: t.procedure
    .input(MoveReplicationTaskMessageSchema)
    .output(MoveReplicationTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
