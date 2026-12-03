import { Hono } from 'hono'
import {
  getCommitteeReportHandler,
  getCommitteeReportCongressHandler,
  getCommitteeReportCongressReportTypeHandler,
  getCommitteeReportCongressReportTypeReportNumberHandler,
  getCommitteeReportCongressReportTypeReportNumberTextHandler,
} from '../routes'

export const committeeReportHandler = new Hono()
  .get(
    '/committee-report',
    getCommitteeReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee-report/:congress',
    getCommitteeReportCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee-report/:congress/:reportType',
    getCommitteeReportCongressReportTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee-report/:congress/:reportType/:reportNumber',
    getCommitteeReportCongressReportTypeReportNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee-report/:congress/:reportType/:reportNumber/text',
    getCommitteeReportCongressReportTypeReportNumberTextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
