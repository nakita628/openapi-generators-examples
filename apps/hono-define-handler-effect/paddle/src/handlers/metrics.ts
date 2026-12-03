import { Hono } from 'hono'
import {
  getMetricsExploreEntitiesHandler,
  postMetricsExploreHandler,
  getMetricsMonthlyRecurringRevenueHandler,
  getMetricsActiveSubscribersHandler,
  getMetricsMonthlyRecurringRevenueChangeHandler,
  getMetricsRevenueHandler,
  getMetricsRefundsHandler,
  getMetricsChargebacksHandler,
  getMetricsCheckoutConversionHandler,
} from '../routes'

export const metricsHandler = new Hono()
  .get(
    '/metrics/explore/entities',
    getMetricsExploreEntitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metrics/explore',
    postMetricsExploreHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/monthly-recurring-revenue',
    getMetricsMonthlyRecurringRevenueHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/active-subscribers',
    getMetricsActiveSubscribersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/monthly-recurring-revenue-change',
    getMetricsMonthlyRecurringRevenueChangeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/revenue',
    getMetricsRevenueHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/refunds',
    getMetricsRefundsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/chargebacks',
    getMetricsChargebacksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/checkout-conversion',
    getMetricsCheckoutConversionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
