import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListConnectorsRouter = t.router({
  postXAmzTargetTransferServiceListConnectors: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
