import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListApplicationsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListApplications: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
