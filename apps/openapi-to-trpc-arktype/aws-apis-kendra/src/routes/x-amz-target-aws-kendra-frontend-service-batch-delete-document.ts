import { initTRPC, TRPCError } from '@trpc/server'
import { BatchDeleteDocumentRequestSchema, BatchDeleteDocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceBatchDeleteDocument: t.procedure
    .input(BatchDeleteDocumentRequestSchema)
    .output(BatchDeleteDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
