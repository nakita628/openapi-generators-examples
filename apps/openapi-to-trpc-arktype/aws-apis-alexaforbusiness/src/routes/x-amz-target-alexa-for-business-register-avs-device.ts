import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterAVSDeviceRequestSchema, RegisterAVSDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessRegisterAVSDeviceRouter = t.router({
  postXAmzTargetAlexaForBusinessRegisterAVSDevice: t.procedure
    .input(RegisterAVSDeviceRequestSchema)
    .output(RegisterAVSDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
