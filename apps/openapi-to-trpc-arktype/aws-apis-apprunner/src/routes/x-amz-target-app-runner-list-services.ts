import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListServicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListServicesRouter = t.router({
  postXAmzTargetAppRunnerListServices: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
