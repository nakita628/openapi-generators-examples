import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListEntityRecognizerSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListEntityRecognizerSummariesRouter = t.router({
  postXAmzTargetComprehend20171127ListEntityRecognizerSummaries: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListEntityRecognizerSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
