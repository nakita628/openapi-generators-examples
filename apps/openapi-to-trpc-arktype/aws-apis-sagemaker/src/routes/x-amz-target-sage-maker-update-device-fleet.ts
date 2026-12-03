import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDeviceFleetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateDeviceFleetRouter = t.router({
  postXAmzTargetSageMakerUpdateDeviceFleet: t.procedure
    .input(UpdateDeviceFleetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
