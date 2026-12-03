import { initTRPC, TRPCError } from '@trpc/server'
import { GetDiskRequestSchema, GetDiskResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDiskRouter = t.router({
  postXAmzTargetLightsail20161128GetDisk: t.procedure
    .input(GetDiskRequestSchema)
    .output(GetDiskResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
