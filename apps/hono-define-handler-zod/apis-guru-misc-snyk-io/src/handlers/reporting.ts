import { Hono } from 'hono'
import {
  postReportingCountsIssuesHandler,
  postReportingCountsIssuesLatestHandler,
  postReportingCountsProjectsHandler,
  postReportingCountsProjectsLatestHandler,
  postReportingCountsTestsHandler,
  postReportingIssuesIndexHandler,
  postReportingIssuesLatestHandler,
} from '../routes'

export const reportingHandler = new Hono()
  .post(
    '/reporting/counts/issues',
    postReportingCountsIssuesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reporting/counts/issues/latest',
    postReportingCountsIssuesLatestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reporting/counts/projects',
    postReportingCountsProjectsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reporting/counts/projects/latest',
    postReportingCountsProjectsLatestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reporting/counts/tests',
    postReportingCountsTestsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reporting/issues/',
    postReportingIssuesIndexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reporting/issues/latest',
    postReportingIssuesLatestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
