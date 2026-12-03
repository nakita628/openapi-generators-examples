import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDevicePoolCompatibilityRequestSchema,
  GetDevicePoolCompatibilityResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetDevicePoolCompatibilityRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetDevicePoolCompatibility: t.procedure
    .input(GetDevicePoolCompatibilityRequestSchema)
    .output(GetDevicePoolCompatibilityResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
