import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateInstanceProfileRequestSchema,
  UpdateInstanceProfileResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateInstanceProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateInstanceProfile: t.procedure
    .input(UpdateInstanceProfileRequestSchema)
    .output(UpdateInstanceProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
