import { Hono } from 'hono'
import {
  postReportsV4Handler,
  getReportsV4HealthHandler,
  getReportsV4VersionHandler,
  getReportsV4ReportIdHandler,
} from '../routes'

export const reportsHandler = new Hono()
  .post(
    '/reports/v4',
    postReportsV4Handler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/v4/health',
    getReportsV4HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/v4/version',
    getReportsV4VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/v4/:reportId',
    getReportsV4ReportIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
