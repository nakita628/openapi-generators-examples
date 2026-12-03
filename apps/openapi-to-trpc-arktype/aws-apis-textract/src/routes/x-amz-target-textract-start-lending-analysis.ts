import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartLendingAnalysisRequestSchema,
  StartLendingAnalysisResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractStartLendingAnalysisRouter = t.router({
  postXAmzTargetTextractStartLendingAnalysis: t.procedure
    .input(StartLendingAnalysisRequestSchema)
    .output(StartLendingAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
