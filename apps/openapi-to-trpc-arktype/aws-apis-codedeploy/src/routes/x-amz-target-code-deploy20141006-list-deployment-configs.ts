import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListDeploymentConfigsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListDeploymentConfigsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListDeploymentConfigs: t.procedure
    .input(type({ 'nextToken?': 'string' }))
    .output(ListDeploymentConfigsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
