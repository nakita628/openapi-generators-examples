import { initTRPC, TRPCError } from '@trpc/server'
import { StopEdgeDeploymentStageRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopEdgeDeploymentStageRouter = t.router({
  postXAmzTargetSageMakerStopEdgeDeploymentStage: t.procedure
    .input(StopEdgeDeploymentStageRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
