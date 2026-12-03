import { initTRPC, TRPCError } from '@trpc/server'
import { GetDeviceRequestSchema, GetDeviceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetDeviceRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetDevice: t.procedure
    .input(GetDeviceRequestSchema)
    .output(GetDeviceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
