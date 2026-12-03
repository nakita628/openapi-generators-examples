import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListServersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListServersRouter = t.router({
  postXAmzTargetTransferServiceListServers: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
