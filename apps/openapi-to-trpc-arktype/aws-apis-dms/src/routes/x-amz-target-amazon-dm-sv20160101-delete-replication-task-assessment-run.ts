import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteReplicationTaskAssessmentRunMessageSchema,
  DeleteReplicationTaskAssessmentRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRun: t.procedure
    .input(DeleteReplicationTaskAssessmentRunMessageSchema)
    .output(DeleteReplicationTaskAssessmentRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
