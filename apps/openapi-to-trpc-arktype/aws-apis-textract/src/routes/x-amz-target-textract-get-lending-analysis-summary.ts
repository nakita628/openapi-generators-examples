import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetLendingAnalysisSummaryRequestSchema,
  GetLendingAnalysisSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractGetLendingAnalysisSummaryRouter = t.router({
  postXAmzTargetTextractGetLendingAnalysisSummary: t.procedure
    .input(GetLendingAnalysisSummaryRequestSchema)
    .output(GetLendingAnalysisSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
