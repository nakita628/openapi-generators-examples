import { Elysia } from 'elysia'
import { PerformanceReportSchema, PerformanceReportListSchema } from '../../components/schemas'
import { PerformancereportModel } from './model'

export const performancereport = new Elysia()
  .model({
    PerformanceReport: PerformanceReportSchema,
    PerformanceReportList: PerformanceReportListSchema,
  })
  .get('/performancereport', ({ query }) => { throw new Error('Not implemented') }, {
    query: PerformancereportModel.adexchangebuyerPerformanceReportListQuery,
    response: { 200: 'PerformanceReportList' },
    detail: {
      tags: ['performanceReport'],
      description: "Retrieves the authenticated user's list of performance metrics.",
      operationId: 'adexchangebuyer.performanceReport.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
