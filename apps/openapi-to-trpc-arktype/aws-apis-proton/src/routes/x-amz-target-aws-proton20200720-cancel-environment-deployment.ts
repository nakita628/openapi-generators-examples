import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelEnvironmentDeploymentInputSchema,
  CancelEnvironmentDeploymentOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CancelEnvironmentDeploymentRouter = t.router({
  postXAmzTargetAwsProton20200720CancelEnvironmentDeployment: t.procedure
    .input(CancelEnvironmentDeploymentInputSchema)
    .output(CancelEnvironmentDeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
