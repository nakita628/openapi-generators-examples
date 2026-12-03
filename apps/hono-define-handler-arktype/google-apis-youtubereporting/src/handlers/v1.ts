import { Hono } from 'hono'
import {
  getV1JobsHandler,
  postV1JobsHandler,
  getV1JobsJobIdHandler,
  deleteV1JobsJobIdHandler,
  getV1JobsJobIdReportsHandler,
  getV1JobsJobIdReportsReportIdHandler,
  getV1MediaResourceNameHandler,
  getV1ReportTypesHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/jobs',
    getV1JobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs',
    postV1JobsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/jobs/:jobId',
    getV1JobsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/jobs/:jobId',
    deleteV1JobsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/jobs/:jobId/reports',
    getV1JobsJobIdReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/jobs/:jobId/reports/:reportId',
    getV1JobsJobIdReportsReportIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/media/:resourceName',
    getV1MediaResourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reportTypes',
    getV1ReportTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
