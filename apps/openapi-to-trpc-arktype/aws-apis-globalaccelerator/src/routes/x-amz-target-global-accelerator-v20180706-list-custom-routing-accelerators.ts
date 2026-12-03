import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCustomRoutingAcceleratorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAccelerators: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListCustomRoutingAcceleratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
