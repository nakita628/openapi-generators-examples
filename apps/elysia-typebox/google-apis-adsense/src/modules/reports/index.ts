import { Elysia } from 'elysia'
import {
  AdsenseReportsGenerateResponseSchema,
  SavedReportSchema,
  SavedReportsSchema,
} from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({
    AdsenseReportsGenerateResponse: AdsenseReportsGenerateResponseSchema,
    SavedReport: SavedReportSchema,
    SavedReports: SavedReportsSchema,
  })
  .get('/reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.adsenseReportsGenerateQuery,
    response: { 200: 'AdsenseReportsGenerateResponse' },
    detail: {
      tags: ['reports'],
      description:
        'Generate an AdSense report based on the report request sent in the query parameters. Returns the result as JSON; to retrieve output in CSV format specify "alt=csv" as a query parameter.',
      operationId: 'adsense.reports.generate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/reports/saved', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.adsenseReportsSavedListQuery,
    response: { 200: 'SavedReports' },
    detail: {
      tags: ['reports'],
      description: 'List all saved reports in this AdSense account.',
      operationId: 'adsense.reports.saved.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/reports/:savedReportId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.adsenseReportsSavedGenerateParams,
    query: ReportsModel.adsenseReportsSavedGenerateQuery,
    response: { 200: 'AdsenseReportsGenerateResponse' },
    detail: {
      tags: ['reports'],
      description:
        'Generate an AdSense report based on the saved report ID sent in the query parameters.',
      operationId: 'adsense.reports.saved.generate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
