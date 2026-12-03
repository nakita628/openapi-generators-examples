import { initTRPC, TRPCError } from '@trpc/server'
import { GetExpenseAnalysisRequestSchema, GetExpenseAnalysisResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractGetExpenseAnalysisRouter = t.router({
  postXAmzTargetTextractGetExpenseAnalysis: t.procedure
    .input(GetExpenseAnalysisRequestSchema)
    .output(GetExpenseAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
