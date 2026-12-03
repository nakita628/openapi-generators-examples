import { initTRPC, TRPCError } from '@trpc/server'
import { AnalyzeExpenseRequestSchema, AnalyzeExpenseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractAnalyzeExpenseRouter = t.router({
  postXAmzTargetTextractAnalyzeExpense: t.procedure
    .input(AnalyzeExpenseRequestSchema)
    .output(AnalyzeExpenseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
