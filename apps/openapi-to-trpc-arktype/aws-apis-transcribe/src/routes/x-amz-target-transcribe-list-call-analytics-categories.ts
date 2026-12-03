import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCallAnalyticsCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListCallAnalyticsCategoriesRouter = t.router({
  postXAmzTargetTranscribeListCallAnalyticsCategories: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListCallAnalyticsCategoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
