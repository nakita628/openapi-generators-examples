import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDiskRequestSchema, CreateDiskResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateDiskRouter = t.router({
  postXAmzTargetLightsail20161128CreateDisk: t.procedure
    .input(CreateDiskRequestSchema)
    .output(CreateDiskResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
