import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteCallAnalyticsJobRequestSchema,
  DeleteCallAnalyticsJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteCallAnalyticsJobRouter = t.router({
  postXAmzTargetTranscribeDeleteCallAnalyticsJob: t.procedure
    .input(DeleteCallAnalyticsJobRequestSchema)
    .output(DeleteCallAnalyticsJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
