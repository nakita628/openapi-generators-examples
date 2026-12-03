import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateReplicationInstanceMessageSchema,
  CreateReplicationInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CreateReplicationInstanceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CreateReplicationInstance: t.procedure
    .input(CreateReplicationInstanceMessageSchema)
    .output(CreateReplicationInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
