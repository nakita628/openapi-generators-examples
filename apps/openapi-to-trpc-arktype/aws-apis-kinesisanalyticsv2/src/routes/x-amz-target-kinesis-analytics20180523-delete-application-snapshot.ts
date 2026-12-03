import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteApplicationSnapshotRequestSchema,
  DeleteApplicationSnapshotResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshotRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshot: t.procedure
    .input(DeleteApplicationSnapshotRequestSchema)
    .output(DeleteApplicationSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
