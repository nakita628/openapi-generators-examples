import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateReplicationTaskMessageSchema,
  CreateReplicationTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CreateReplicationTaskRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CreateReplicationTask: t.procedure
    .input(CreateReplicationTaskMessageSchema)
    .output(CreateReplicationTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
