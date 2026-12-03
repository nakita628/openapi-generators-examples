import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutMobileDeviceAccessOverrideRequestSchema,
  PutMobileDeviceAccessOverrideResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServicePutMobileDeviceAccessOverrideRouter = t.router({
  postXAmzTargetWorkMailServicePutMobileDeviceAccessOverride: t.procedure
    .input(PutMobileDeviceAccessOverrideRequestSchema)
    .output(PutMobileDeviceAccessOverrideResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
