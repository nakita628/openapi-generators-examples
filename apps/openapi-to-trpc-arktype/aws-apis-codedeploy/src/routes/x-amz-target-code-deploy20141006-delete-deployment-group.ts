import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDeploymentGroupInputSchema, DeleteDeploymentGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006DeleteDeploymentGroupRouter = t.router({
  postXAmzTargetCodeDeploy20141006DeleteDeploymentGroup: t.procedure
    .input(DeleteDeploymentGroupInputSchema)
    .output(DeleteDeploymentGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
