import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListDocumentClassifierSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDocumentClassifierSummariesRouter = t.router({
  postXAmzTargetComprehend20171127ListDocumentClassifierSummaries: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListDocumentClassifierSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
