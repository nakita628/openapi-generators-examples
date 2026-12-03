import { Hono } from 'hono'
import {
  postCashflowReportRefreshHandler,
  postCashflowReportGetHandler,
  postCashflowReportTransactionsGetHandler,
  postCashflowReportInsightsGetHandler,
} from '../routes'

export const cashflowReportHandler = new Hono()
  .post(
    '/cashflow_report/refresh',
    postCashflowReportRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cashflow_report/get',
    postCashflowReportGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cashflow_report/transactions/get',
    postCashflowReportTransactionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cashflow_report/insights/get',
    postCashflowReportInsightsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
