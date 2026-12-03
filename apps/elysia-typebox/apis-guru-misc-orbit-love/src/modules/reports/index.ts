import { Elysia, t } from 'elysia'
import { ReportsModel } from './model'

export const reports = new Elysia().get('/:workspace_slug/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: ReportsModel.getByWorkspace_slugReportsParams,
  query: ReportsModel.getByWorkspace_slugReportsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Reports'],
    summary: 'Get a workspace stats',
    operationId: 'getByWorkspace_slugReports',
    security: [{ bearer: [] }],
  },
})
