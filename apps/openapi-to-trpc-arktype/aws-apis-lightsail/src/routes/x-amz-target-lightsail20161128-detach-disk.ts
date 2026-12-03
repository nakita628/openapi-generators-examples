import { initTRPC, TRPCError } from '@trpc/server'
import { DetachDiskRequestSchema, DetachDiskResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DetachDiskRouter = t.router({
  postXAmzTargetLightsail20161128DetachDisk: t.procedure
    .input(DetachDiskRequestSchema)
    .output(DetachDiskResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
