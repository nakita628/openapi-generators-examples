import { Hono } from 'hono'
import {
  getReportReportStatusReportIdHandler,
  getReportSubscriptionsByDateHandler,
  getReportSubscriptionsByStatusHandler,
  getReportSubscriptionsOrderByDateHandler,
  getReportSubscriptionsScheduledHandler,
  getReportSubscriptionsUpdatedHandler,
} from '../routes'

export const reportHandler = new Hono()
  .get(
    '/report/reportStatus/:reportId',
    getReportReportStatusReportIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/subscriptionsByDate',
    getReportSubscriptionsByDateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/subscriptionsByStatus',
    getReportSubscriptionsByStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/subscriptionsOrderByDate',
    getReportSubscriptionsOrderByDateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/subscriptionsScheduled',
    getReportSubscriptionsScheduledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/subscriptionsUpdated',
    getReportSubscriptionsUpdatedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
