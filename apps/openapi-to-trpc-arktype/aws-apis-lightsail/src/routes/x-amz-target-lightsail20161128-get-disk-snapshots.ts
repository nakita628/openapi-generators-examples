import { initTRPC, TRPCError } from '@trpc/server'
import { GetDiskSnapshotsRequestSchema, GetDiskSnapshotsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDiskSnapshotsRouter = t.router({
  postXAmzTargetLightsail20161128GetDiskSnapshots: t.procedure
    .input(GetDiskSnapshotsRequestSchema)
    .output(GetDiskSnapshotsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
