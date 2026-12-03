import { initTRPC, TRPCError } from '@trpc/server'
import {
  InvestmentsAuthGetRequestSchema,
  InvestmentsAuthGetResponseSchema,
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsHoldingsGetResponseSchema,
  InvestmentsRefreshRequestSchema,
  InvestmentsRefreshResponseSchema,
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
  postInvestmentsRefresh: t.procedure
    .input(InvestmentsRefreshRequestSchema)
    .output(InvestmentsRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvestmentsAuthGet: t.procedure
    .input(InvestmentsAuthGetRequestSchema)
    .output(InvestmentsAuthGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
