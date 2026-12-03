import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListApplicationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListApplicationsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListApplications: t.procedure
    .input(type({ 'nextToken?': 'string' }))
    .output(ListApplicationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
