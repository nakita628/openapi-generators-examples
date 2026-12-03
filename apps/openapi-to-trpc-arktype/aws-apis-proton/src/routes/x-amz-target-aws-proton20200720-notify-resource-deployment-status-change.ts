import { initTRPC, TRPCError } from '@trpc/server'
import {
  NotifyResourceDeploymentStatusChangeInputSchema,
  NotifyResourceDeploymentStatusChangeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeRouter = t.router({
  postXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChange: t.procedure
    .input(NotifyResourceDeploymentStatusChangeInputSchema)
    .output(NotifyResourceDeploymentStatusChangeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
