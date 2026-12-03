import { initTRPC, TRPCError } from '@trpc/server'
import { AnalyzeDocumentRequestSchema, AnalyzeDocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractAnalyzeDocumentRouter = t.router({
  postXAmzTargetTextractAnalyzeDocument: t.procedure
    .input(AnalyzeDocumentRequestSchema)
    .output(AnalyzeDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
