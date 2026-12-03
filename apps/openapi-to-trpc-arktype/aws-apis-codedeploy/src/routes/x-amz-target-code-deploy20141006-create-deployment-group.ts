import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDeploymentGroupInputSchema, CreateDeploymentGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006CreateDeploymentGroupRouter = t.router({
  postXAmzTargetCodeDeploy20141006CreateDeploymentGroup: t.procedure
    .input(CreateDeploymentGroupInputSchema)
    .output(CreateDeploymentGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
