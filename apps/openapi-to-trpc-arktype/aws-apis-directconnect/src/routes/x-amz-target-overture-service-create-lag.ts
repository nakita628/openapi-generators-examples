import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLagRequestSchema, LagSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateLagRouter = t.router({
  postXAmzTargetOvertureServiceCreateLag: t.procedure
    .input(CreateLagRequestSchema)
    .output(LagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
