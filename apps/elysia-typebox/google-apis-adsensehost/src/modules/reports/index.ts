import { Elysia } from 'elysia'
import { ReportSchema } from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({ Report: ReportSchema })
  .get('/reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.adsensehostReportsGenerateQuery,
    response: { 200: 'Report' },
    detail: {
      tags: ['reports'],
      description:
        'Generate an AdSense report based on the report request sent in the query parameters. Returns the result as JSON; to retrieve output in CSV format specify "alt=csv" as a query parameter.',
      operationId: 'adsensehost.reports.generate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
