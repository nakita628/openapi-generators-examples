import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetDeploymentGroupsInputSchema,
  BatchGetDeploymentGroupsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetDeploymentGroupsRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentGroups: t.procedure
    .input(BatchGetDeploymentGroupsInputSchema)
    .output(BatchGetDeploymentGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
