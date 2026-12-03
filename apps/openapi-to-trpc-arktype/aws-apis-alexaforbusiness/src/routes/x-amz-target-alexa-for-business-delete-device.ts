import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDeviceRequestSchema, DeleteDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteDeviceRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteDevice: t.procedure
    .input(DeleteDeviceRequestSchema)
    .output(DeleteDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
