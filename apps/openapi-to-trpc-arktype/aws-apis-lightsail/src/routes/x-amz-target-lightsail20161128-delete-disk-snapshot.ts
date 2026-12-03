import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDiskSnapshotRequestSchema, DeleteDiskSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteDiskSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128DeleteDiskSnapshot: t.procedure
    .input(DeleteDiskSnapshotRequestSchema)
    .output(DeleteDiskSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
