import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetApplicationsInputSchema, BatchGetApplicationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetApplicationsRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetApplications: t.procedure
    .input(BatchGetApplicationsInputSchema)
    .output(BatchGetApplicationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
