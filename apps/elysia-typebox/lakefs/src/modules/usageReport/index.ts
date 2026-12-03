import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  InstallationUsageReportSchema,
  UsageReportSchema,
} from '../../components/schemas'
import { UsageReportModel } from './model'

export const usageReport = new Elysia()
  .model({
    Error: ErrorSchema,
    InstallationUsageReport: InstallationUsageReportSchema,
    UsageReport: UsageReportSchema,
  })
  .get('/usage-report/summary', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'InstallationUsageReport',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: 'get usage report summary',
      operationId: 'getUsageReportSummary',
    },
  })
