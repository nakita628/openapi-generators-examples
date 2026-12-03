import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDiskFromSnapshotRequestSchema,
  CreateDiskFromSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateDiskFromSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CreateDiskFromSnapshot: t.procedure
    .input(CreateDiskFromSnapshotRequestSchema)
    .output(CreateDiskFromSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
