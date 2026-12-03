import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  ShuttleReportSchema,
  ShuttleReportCreateRequestSchema,
  ShuttleReportOutputSchema,
  ShuttleReportsSchema,
} from '../../components/schemas'
import { ShuttleReportsModel } from './model'

export const shuttleReports = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShuttleReport: ShuttleReportSchema,
    ShuttleReportCreateRequest: ShuttleReportCreateRequestSchema,
    ShuttleReportOutput: ShuttleReportOutputSchema,
    ShuttleReports: ShuttleReportsSchema,
  })
  .get('/shuttle_reports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShuttleReportsModel.getShuttleReportsV20260Query,
    headers: ShuttleReportsModel.getShuttleReportsV20260Headers,
    response: {
      200: 'ShuttleReports',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'List shuttle reports',
      description:
        'Returns a paginated list of reports generated for the shuttle run\nidentified by `run_id`.',
      operationId: 'get_shuttle_reports_v2026.0',
    },
  })
  .post('/shuttle_reports', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ShuttleReportsModel.postShuttleReportsV20260Headers,
    body: 'ShuttleReportCreateRequest',
    response: {
      202: 'ShuttleReport',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Create shuttle report',
      description:
        'Requests asynchronous generation of a report for a shuttle run. The\nreport is returned immediately in `pending` or `processing` status.\nPoll `GET /shuttle_reports/{shuttle_report_id}` while `status` is\n`pending` or `processing`. Stop when `status` is `complete`, `failed`,\n`canceled`, or `unknown`. Repeating this request with the same\nparameters reuses the existing report instead of creating a duplicate.',
      operationId: 'post_shuttle_reports_v2026.0',
    },
  })
  .get('/shuttle_reports/:shuttle_report_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttleReportsModel.getShuttleReportsIdV20260Params,
    headers: ShuttleReportsModel.getShuttleReportsIdV20260Headers,
    response: {
      200: 'ShuttleReport',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Get shuttle report by ID',
      description:
        'Returns details for a single shuttle report identified by its ID,\nincluding generation status and, once generation finishes, the Box\noutput reference.',
      operationId: 'get_shuttle_reports_id_v2026.0',
    },
  })
