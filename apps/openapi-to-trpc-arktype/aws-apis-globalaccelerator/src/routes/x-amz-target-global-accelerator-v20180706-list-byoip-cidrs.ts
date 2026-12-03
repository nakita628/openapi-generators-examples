import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListByoipCidrsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListByoipCidrsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListByoipCidrs: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListByoipCidrsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
