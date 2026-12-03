import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BalanceSheetResponseSchema,
  CashflowResponseSchema,
  IncomeByContactResponseSchema,
  ProfitAndLossResponseSchema,
  TrialBalanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const FinancialStatementsRouter = t.router({
  getFinancialStatementsBalanceSheet: t.procedure
    .input(type({ 'balanceDate?': 'string' }))
    .output(BalanceSheetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsCashflow: t.procedure
    .input(type({ 'startDate?': 'string', 'endDate?': 'string' }))
    .output(CashflowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsProfitAndLoss: t.procedure
    .input(type({ 'startDate?': 'string', 'endDate?': 'string' }))
    .output(ProfitAndLossResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsTrialBalance: t.procedure
    .input(type({ 'endDate?': 'string' }))
    .output(TrialBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsContactsRevenue: t.procedure
    .input(
      type({
        'contactIds?': 'string.uuid[]',
        'includeManualJournals?': 'boolean',
        'startDate?': 'string',
        'endDate?': 'string',
      }),
    )
    .output(IncomeByContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinancialStatementsContactsExpense: t.procedure
    .input(
      type({
        'contactIds?': 'string.uuid[]',
        'includeManualJournals?': 'boolean',
        'startDate?': 'string',
        'endDate?': 'string',
      }),
    )
    .output(IncomeByContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
