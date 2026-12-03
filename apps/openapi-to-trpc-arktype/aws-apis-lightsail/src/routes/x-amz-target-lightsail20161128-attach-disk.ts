import { initTRPC, TRPCError } from '@trpc/server'
import { AttachDiskRequestSchema, AttachDiskResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128AttachDiskRouter = t.router({
  postXAmzTargetLightsail20161128AttachDisk: t.procedure
    .input(AttachDiskRequestSchema)
    .output(AttachDiskResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
