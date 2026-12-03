import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetDeploymentInstancesInputSchema,
  BatchGetDeploymentInstancesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetDeploymentInstancesRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentInstances: t.procedure
    .input(BatchGetDeploymentInstancesInputSchema)
    .output(BatchGetDeploymentInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
