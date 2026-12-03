import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListVpcConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListVpcConnectorsRouter = t.router({
  postXAmzTargetAppRunnerListVpcConnectors: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListVpcConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
