import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  ReportCreateRequestSchema,
  ReportCreateResponseSchema,
  ReportResponseSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { ReportModel } from './model'

export const report = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    ReportCreateRequest: ReportCreateRequestSchema,
    ReportCreateResponse: ReportCreateResponseSchema,
    ReportResponse: ReportResponseSchema,
    WarningResponse: WarningResponseSchema,
  })
  .post('/report/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportCreateRequest',
    response: { 200: 'ReportCreateResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Report'],
      summary: 'Create Report',
      description:
        'Request the creation of one or more report(s).\n\nWhen the report(s) have been generated, you will receive an email (one per requested report type) containing a link to download the report as a CSV file. The requested date range may be up to 12 months in duration, and `start_date` must not be more than 10 years in the past.',
      operationId: 'reportCreate',
      security: [{ api_key: [] }],
    },
  })
