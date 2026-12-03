import { initTRPC, TRPCError } from '@trpc/server'
import { StartEdgeDeploymentStageRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStartEdgeDeploymentStageRouter = t.router({
  postXAmzTargetSageMakerStartEdgeDeploymentStage: t.procedure
    .input(StartEdgeDeploymentStageRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
