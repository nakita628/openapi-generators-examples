import { initTRPC, TRPCError } from '@trpc/server'
import { GetLendingAnalysisRequestSchema, GetLendingAnalysisResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractGetLendingAnalysisRouter = t.router({
  postXAmzTargetTextractGetLendingAnalysis: t.procedure
    .input(GetLendingAnalysisRequestSchema)
    .output(GetLendingAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
