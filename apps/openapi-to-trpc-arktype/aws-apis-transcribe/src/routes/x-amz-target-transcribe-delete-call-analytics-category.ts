import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteCallAnalyticsCategoryRequestSchema,
  DeleteCallAnalyticsCategoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteCallAnalyticsCategoryRouter = t.router({
  postXAmzTargetTranscribeDeleteCallAnalyticsCategory: t.procedure
    .input(DeleteCallAnalyticsCategoryRequestSchema)
    .output(DeleteCallAnalyticsCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
