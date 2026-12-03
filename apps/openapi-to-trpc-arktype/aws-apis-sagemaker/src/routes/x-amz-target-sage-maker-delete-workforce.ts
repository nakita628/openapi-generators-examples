import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWorkforceRequestSchema, DeleteWorkforceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteWorkforceRouter = t.router({
  postXAmzTargetSageMakerDeleteWorkforce: t.procedure
    .input(DeleteWorkforceRequestSchema)
    .output(DeleteWorkforceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
