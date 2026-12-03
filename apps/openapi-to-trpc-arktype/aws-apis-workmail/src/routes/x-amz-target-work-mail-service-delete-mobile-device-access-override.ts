import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteMobileDeviceAccessOverrideRequestSchema,
  DeleteMobileDeviceAccessOverrideResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverride: t.procedure
    .input(DeleteMobileDeviceAccessOverrideRequestSchema)
    .output(DeleteMobileDeviceAccessOverrideResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
