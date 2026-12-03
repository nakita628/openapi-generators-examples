import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTrialRequestSchema, UpdateTrialResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateTrialRouter = t.router({
  postXAmzTargetSageMakerUpdateTrial: t.procedure
    .input(UpdateTrialRequestSchema)
    .output(UpdateTrialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
