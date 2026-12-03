import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateInstanceSnapshotRequestSchema,
  CreateInstanceSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateInstanceSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CreateInstanceSnapshot: t.procedure
    .input(CreateInstanceSnapshotRequestSchema)
    .output(CreateInstanceSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
