import { initTRPC, TRPCError } from '@trpc/server'
import {
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsHoldingsGetResponseSchema,
  InvestmentsTransactionsGetRequestSchema,
  InvestmentsTransactionsGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const investmentsRouter = t.router({
  postInvestmentsHoldingsGet: t.procedure
    .input(InvestmentsHoldingsGetRequestSchema)
    .output(InvestmentsHoldingsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvestmentsTransactionsGet: t.procedure
    .input(InvestmentsTransactionsGetRequestSchema)
    .output(InvestmentsTransactionsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
