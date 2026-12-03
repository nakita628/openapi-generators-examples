import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAcceleratorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListAcceleratorsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListAccelerators: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListAcceleratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
