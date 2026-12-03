import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartReplicationTaskMessageSchema,
  StartReplicationTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101StartReplicationTaskRouter = t.router({
  postXAmzTargetAmazonDMSv20160101StartReplicationTask: t.procedure
    .input(StartReplicationTaskMessageSchema)
    .output(StartReplicationTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
