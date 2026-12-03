import { Hono } from 'hono'
import {
  getActionReportInstanceStatusHandler,
  postActionReportInstanceStatusHandler,
} from '../routes'

export const actionReportInstanceStatusHandler = new Hono()
  .get(
    '/#Action=ReportInstanceStatus',
    getActionReportInstanceStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ReportInstanceStatus',
    postActionReportInstanceStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
