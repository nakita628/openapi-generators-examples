import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDevicePoolRequestSchema, DeleteDevicePoolResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteDevicePoolRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteDevicePool: t.procedure
    .input(DeleteDevicePoolRequestSchema)
    .output(DeleteDevicePoolResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
