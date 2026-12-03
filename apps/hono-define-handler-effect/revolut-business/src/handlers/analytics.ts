import { Hono } from 'hono'
import {
  postAnalyticsSpendingSearchHandler,
  postAnalyticsSpendingBreakdownSearchHandler,
  postAnalyticsIncomeSearchHandler,
  postAnalyticsIncomeBreakdownSearchHandler,
  postAnalyticsCashflowSearchHandler,
  postAnalyticsTotalWealthSearchHandler,
  postAnalyticsTotalWealthBreakdownSearchHandler,
} from '../routes'

export const analyticsHandler = new Hono()
  .post(
    '/analytics/spending/search',
    postAnalyticsSpendingSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/spending/breakdown/search',
    postAnalyticsSpendingBreakdownSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/income/search',
    postAnalyticsIncomeSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/income/breakdown/search',
    postAnalyticsIncomeBreakdownSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/cashflow/search',
    postAnalyticsCashflowSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/total-wealth/search',
    postAnalyticsTotalWealthSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/total-wealth/breakdown/search',
    postAnalyticsTotalWealthBreakdownSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
