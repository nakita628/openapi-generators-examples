import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteReplicationSubnetGroupMessageSchema,
  DeleteReplicationSubnetGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroup: t.procedure
    .input(DeleteReplicationSubnetGroupMessageSchema)
    .output(DeleteReplicationSubnetGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
