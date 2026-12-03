import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDevicePoolRequestSchema, CreateDevicePoolResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateDevicePoolRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateDevicePool: t.procedure
    .input(CreateDevicePoolRequestSchema)
    .output(CreateDevicePoolResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
