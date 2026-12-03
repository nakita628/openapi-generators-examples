import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAutoSnapshotRequestSchema, DeleteAutoSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteAutoSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128DeleteAutoSnapshot: t.procedure
    .input(DeleteAutoSnapshotRequestSchema)
    .output(DeleteAutoSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
