import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDeviceFleetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteDeviceFleetRouter = t.router({
  postXAmzTargetSageMakerDeleteDeviceFleet: t.procedure
    .input(DeleteDeviceFleetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
