import { initTRPC, TRPCError } from '@trpc/server'
import { GetAutoSnapshotsRequestSchema, GetAutoSnapshotsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetAutoSnapshotsRouter = t.router({
  postXAmzTargetLightsail20161128GetAutoSnapshots: t.procedure
    .input(GetAutoSnapshotsRequestSchema)
    .output(GetAutoSnapshotsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
