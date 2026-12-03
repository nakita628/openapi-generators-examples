import { initTRPC, TRPCError } from '@trpc/server'
import { StopDeploymentInputSchema, StopDeploymentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006StopDeploymentRouter = t.router({
  postXAmzTargetCodeDeploy20141006StopDeployment: t.procedure
    .input(StopDeploymentInputSchema)
    .output(StopDeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
