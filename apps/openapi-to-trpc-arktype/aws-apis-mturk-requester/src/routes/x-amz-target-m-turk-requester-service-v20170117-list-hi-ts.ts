import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListHITsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListHITsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListHITs: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListHITsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
