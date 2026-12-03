import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateFlywheelRequestSchema, UpdateFlywheelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127UpdateFlywheelRouter = t.router({
  postXAmzTargetComprehend20171127UpdateFlywheel: t.procedure
    .input(UpdateFlywheelRequestSchema)
    .output(UpdateFlywheelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
