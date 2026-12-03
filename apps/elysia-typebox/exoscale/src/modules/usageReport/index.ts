import { Elysia } from 'elysia'
import { UsageReportModel } from './model'

export const usageReport = new Elysia().get('/usage-report', ({ query }) => { throw new Error('Not implemented') }, {
  query: UsageReportModel.getUsageReportQuery,
  response: { 200: UsageReportModel.getUsageReportResponse200 },
  detail: {
    tags: ['organization'],
    summary: 'Retrieve organization usage reports',
    description: 'Returns aggregated usage reports for an organization',
    operationId: 'get-usage-report',
  },
})
