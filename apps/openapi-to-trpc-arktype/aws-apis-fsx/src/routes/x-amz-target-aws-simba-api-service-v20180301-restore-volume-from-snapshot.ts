import { initTRPC, TRPCError } from '@trpc/server'
import {
  RestoreVolumeFromSnapshotRequestSchema,
  RestoreVolumeFromSnapshotResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301RestoreVolumeFromSnapshotRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301RestoreVolumeFromSnapshot: t.procedure
    .input(RestoreVolumeFromSnapshotRequestSchema)
    .output(RestoreVolumeFromSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
