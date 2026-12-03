import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  CashflowReportRefreshRequestSchema,
  CashflowReportGetRequestSchema,
  CashflowReportTransactionsGetRequestSchema,
  CashflowReportInsightsGetRequestSchema,
} from '../components'

export const cashflowReportHandler = new Hono()
  .post(
    '/cashflow_report/refresh',
    tbValidator('json', CashflowReportRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cashflow_report/get', tbValidator('json', CashflowReportGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/cashflow_report/transactions/get',
    tbValidator('json', CashflowReportTransactionsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cashflow_report/insights/get',
    tbValidator('json', CashflowReportInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
