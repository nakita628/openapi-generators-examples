import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTrialRequestSchema, DeleteTrialResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteTrialRouter = t.router({
  postXAmzTargetSageMakerDeleteTrial: t.procedure
    .input(DeleteTrialRequestSchema)
    .output(DeleteTrialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
