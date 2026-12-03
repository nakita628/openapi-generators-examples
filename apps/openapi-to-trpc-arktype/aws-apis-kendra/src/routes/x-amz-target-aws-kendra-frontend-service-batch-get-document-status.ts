import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetDocumentStatusRequestSchema,
  BatchGetDocumentStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatus: t.procedure
    .input(BatchGetDocumentStatusRequestSchema)
    .output(BatchGetDocumentStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
