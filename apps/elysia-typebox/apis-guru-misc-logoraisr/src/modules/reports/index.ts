import { Elysia, t } from 'elysia'
import {
  ColorSchema,
  ReportSchema,
  ReportRequestSchema,
  ReportResponseSchema,
  ResultSchema,
} from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({
    Color: ColorSchema,
    Report: ReportSchema,
    ReportRequest: ReportRequestSchema,
    ReportResponse: ReportResponseSchema,
    Result: ResultSchema,
  })
  .get('/reports', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Report', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['reports'],
      summary: 'Get user report list.',
      description: "This GET method lists the user's reports.",
      operationId: 'reports_list',
    },
  })
  .post('/reports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportRequest',
    response: { 201: 'ReportResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['reports'],
      summary: 'Create a new report.',
      description: 'This POST-Method creates a new report.',
      operationId: 'reports_create',
    },
  })
  .get('/reports/:report_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.reports_readParams,
    response: { 200: 'Report', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['reports'],
      summary: 'Get report details.',
      description: 'This GET-Method returns the details of a specific report.',
      operationId: 'reports_read',
    },
  })
