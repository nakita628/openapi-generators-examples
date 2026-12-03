import { Elysia, t } from 'elysia'
import { HistoryExportResultEntitySchema } from '../../components/schemas'
import { HistoryExportResultsModel } from './model'

export const historyExportResults = new Elysia()
  .model({ HistoryExportResultEntity: HistoryExportResultEntitySchema })
  .get('/history_export_results', ({ query }) => { throw new Error('Not implemented') }, {
    query: HistoryExportResultsModel.GetHistoryExportResultsQuery,
    response: {
      200: HistoryExportResultsModel.GetHistoryExportResultsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['history_export_results'],
      summary: 'List History Export Results',
      description: 'List History Export Results',
      operationId: 'GetHistoryExportResults',
    },
  })
