import { Hono } from 'hono'
import {
  getAnalyticsGrossRevenueHandler,
  getAnalyticsInvoiceCollectionHandler,
  getAnalyticsInvoicedUsageHandler,
  getAnalyticsMrrHandler,
  getAnalyticsOverdueBalanceHandler,
  getAnalyticsUsageHandler,
} from '../routes'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/gross_revenue',
    getAnalyticsGrossRevenueHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/invoice_collection',
    getAnalyticsInvoiceCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/invoiced_usage',
    getAnalyticsInvoicedUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/mrr',
    getAnalyticsMrrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/overdue_balance',
    getAnalyticsOverdueBalanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/usage',
    getAnalyticsUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
