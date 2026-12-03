import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListIndicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListIndicesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListIndices: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListIndicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
