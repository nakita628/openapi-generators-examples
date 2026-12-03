import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListInstancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListInstancesRouter = t.router({
  postXAmzTargetSWBExternalServiceListInstances: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
