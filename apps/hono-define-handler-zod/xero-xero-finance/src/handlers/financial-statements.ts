import { Hono } from 'hono'
import {
  getFinancialStatementsBalanceSheetHandler,
  getFinancialStatementsCashflowHandler,
  getFinancialStatementsProfitAndLossHandler,
  getFinancialStatementsTrialBalanceHandler,
  getFinancialStatementsContactsRevenueHandler,
  getFinancialStatementsContactsExpenseHandler,
} from '../routes'

export const financialStatementsHandler = new Hono()
  .get(
    '/FinancialStatements/BalanceSheet',
    getFinancialStatementsBalanceSheetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/FinancialStatements/Cashflow',
    getFinancialStatementsCashflowHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/FinancialStatements/ProfitAndLoss',
    getFinancialStatementsProfitAndLossHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/FinancialStatements/TrialBalance',
    getFinancialStatementsTrialBalanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/FinancialStatements/contacts/revenue',
    getFinancialStatementsContactsRevenueHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/FinancialStatements/contacts/expense',
    getFinancialStatementsContactsExpenseHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
