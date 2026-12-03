import { Hono } from 'hono'
import {
  postTransactionalSMSSendHandler,
  postTransactionalSMSSmsHandler,
  getTransactionalSMSStatisticsAggregatedReportHandler,
  getTransactionalSMSStatisticsEventsHandler,
  getTransactionalSMSStatisticsReportsHandler,
  getTransactionalSMSTemplatesHandler,
} from '../routes'

export const transactionalSmsHandler = new Hono()
  .post(
    '/transactionalSMS/send',
    postTransactionalSMSSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactionalSMS/sms',
    postTransactionalSMSSmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactionalSMS/statistics/aggregatedReport',
    getTransactionalSMSStatisticsAggregatedReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactionalSMS/statistics/events',
    getTransactionalSMSStatisticsEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactionalSMS/statistics/reports',
    getTransactionalSMSStatisticsReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactionalSMS/templates',
    getTransactionalSMSTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
