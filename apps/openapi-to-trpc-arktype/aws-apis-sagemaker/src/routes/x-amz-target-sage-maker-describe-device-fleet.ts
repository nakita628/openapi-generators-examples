import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDeviceFleetRequestSchema, DescribeDeviceFleetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeDeviceFleetRouter = t.router({
  postXAmzTargetSageMakerDescribeDeviceFleet: t.procedure
    .input(DescribeDeviceFleetRequestSchema)
    .output(DescribeDeviceFleetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
