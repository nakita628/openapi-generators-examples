import { Hono } from 'hono'
import {
  getReportsTenNinetyNineHandler,
  getReportsAgedPayablesByContactHandler,
  getReportsAgedReceivablesByContactHandler,
  getReportsBalanceSheetHandler,
  getReportsBankSummaryHandler,
  getReportsReportIDHandler,
  getReportsBudgetSummaryHandler,
  getReportsExecutiveSummaryHandler,
  getReportsHandler,
  getReportsProfitAndLossHandler,
  getReportsTrialBalanceHandler,
} from '../routes'

export const reportsHandler = new Hono()
  .get(
    '/Reports/TenNinetyNine',
    getReportsTenNinetyNineHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Reports/AgedPayablesByContact',
    getReportsAgedPayablesByContactHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Reports/AgedReceivablesByContact',
    getReportsAgedReceivablesByContactHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Reports/BalanceSheet',
    getReportsBalanceSheetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Reports/BankSummary',
    getReportsBankSummaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Reports/:ReportID',
    getReportsReportIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Reports/BudgetSummary',
    getReportsBudgetSummaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Reports/ExecutiveSummary',
    getReportsExecutiveSummaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Reports',
    getReportsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Reports/ProfitAndLoss',
    getReportsProfitAndLossHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Reports/TrialBalance',
    getReportsTrialBalanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
