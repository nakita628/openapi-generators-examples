import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListParallelDataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListParallelDataRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListParallelData: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListParallelDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
