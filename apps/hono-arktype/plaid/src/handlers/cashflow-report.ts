import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  CashflowReportRefreshRequestSchema,
  CashflowReportGetRequestSchema,
  CashflowReportTransactionsGetRequestSchema,
  CashflowReportInsightsGetRequestSchema,
} from '../components'

export const cashflowReportHandler = new Hono()
  .post(
    '/cashflow_report/refresh',
    sValidator('json', CashflowReportRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cashflow_report/get', sValidator('json', CashflowReportGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/cashflow_report/transactions/get',
    sValidator('json', CashflowReportTransactionsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cashflow_report/insights/get',
    sValidator('json', CashflowReportInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
