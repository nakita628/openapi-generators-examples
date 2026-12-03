import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListWorkerBlocksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocks: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListWorkerBlocksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
