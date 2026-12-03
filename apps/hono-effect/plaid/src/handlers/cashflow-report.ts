import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CashflowReportRefreshRequestSchema,
  CashflowReportGetRequestSchema,
  CashflowReportTransactionsGetRequestSchema,
  CashflowReportInsightsGetRequestSchema,
} from '../components'

export const cashflowReportHandler = new Hono()
  .post(
    '/cashflow_report/refresh',
    sValidator('json', Schema.toStandardSchemaV1(CashflowReportRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cashflow_report/get',
    sValidator('json', Schema.toStandardSchemaV1(CashflowReportGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cashflow_report/transactions/get',
    sValidator('json', Schema.toStandardSchemaV1(CashflowReportTransactionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cashflow_report/insights/get',
    sValidator('json', Schema.toStandardSchemaV1(CashflowReportInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
