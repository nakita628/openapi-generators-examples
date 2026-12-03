import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSnapshotRequestSchema, CreateSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateSnapshotRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateSnapshot: t.procedure
    .input(CreateSnapshotRequestSchema)
    .output(CreateSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
