import { Hono } from 'hono'
import {
  getAuditFrameworksHandler,
  postAuditFrameworksHandler,
  getAuditReportPlansHandler,
  postAuditReportPlansHandler,
  getAuditFrameworksFrameworkNameHandler,
  putAuditFrameworksFrameworkNameHandler,
  deleteAuditFrameworksFrameworkNameHandler,
  getAuditReportPlansReportPlanNameHandler,
  putAuditReportPlansReportPlanNameHandler,
  deleteAuditReportPlansReportPlanNameHandler,
  getAuditReportJobsReportJobIdHandler,
  getAuditReportJobsHandler,
  postAuditReportJobsReportPlanNameHandler,
} from '../routes'

export const auditHandler = new Hono()
  .get(
    '/audit/frameworks',
    getAuditFrameworksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audit/frameworks',
    postAuditFrameworksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/report-plans',
    getAuditReportPlansHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audit/report-plans',
    postAuditReportPlansHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/frameworks/:frameworkName',
    getAuditFrameworksFrameworkNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/audit/frameworks/:frameworkName',
    putAuditFrameworksFrameworkNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/audit/frameworks/:frameworkName',
    deleteAuditFrameworksFrameworkNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/report-plans/:reportPlanName',
    getAuditReportPlansReportPlanNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/audit/report-plans/:reportPlanName',
    putAuditReportPlansReportPlanNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/audit/report-plans/:reportPlanName',
    deleteAuditReportPlansReportPlanNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/report-jobs/:reportJobId',
    getAuditReportJobsReportJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/report-jobs',
    getAuditReportJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audit/report-jobs/:reportPlanName',
    postAuditReportJobsReportPlanNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
