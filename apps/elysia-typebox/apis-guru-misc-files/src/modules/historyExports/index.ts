import { Elysia, t } from 'elysia'
import { HistoryExportEntitySchema } from '../../components/schemas'
import { HistoryExportsModel } from './model'

export const historyExports = new Elysia()
  .model({ HistoryExportEntity: HistoryExportEntitySchema })
  .post('/history_exports', ({ body }) => { throw new Error('Not implemented') }, {
    body: HistoryExportsModel.PostHistoryExportsBody,
    response: {
      201: 'HistoryExportEntity',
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
      tags: ['history_exports'],
      summary: 'Create History Export',
      description: 'Create History Export',
      operationId: 'PostHistoryExports',
    },
  })
  .get('/history_exports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: HistoryExportsModel.GetHistoryExportsIdParams,
    response: {
      200: 'HistoryExportEntity',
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
      tags: ['history_exports'],
      summary: 'Show History Export',
      description: 'Show History Export',
      operationId: 'GetHistoryExportsId',
    },
  })
