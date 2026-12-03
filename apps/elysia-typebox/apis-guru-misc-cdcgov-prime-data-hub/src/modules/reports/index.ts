import { Elysia, t } from 'elysia'
import {
  DestinationSchema,
  DetailSchema,
  ItemRoutingSchema,
  ReportSchema,
} from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({
    Destination: DestinationSchema,
    Detail: DetailSchema,
    ItemRouting: ItemRoutingSchema,
    Report: ReportSchema,
  })
  .post('/reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.postReportsQuery,
    response: { 200: 'Report', 201: 'Report', 400: 'Report', 500: t.Void() },
    detail: {
      tags: [],
      summary: 'Post a report to the data hub',
      operationId: 'postReports',
      security: [{ ApiKeyAuth: [] }],
    },
  })
