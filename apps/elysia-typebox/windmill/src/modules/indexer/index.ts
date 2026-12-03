import { Elysia, t } from 'elysia'
import { IndexerModel } from './model'

export const indexer = new Elysia()
  .delete('/indexer/delete/:idx_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexerModel.clearIndexParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['indexSearch'],
      summary: 'Clear an index and restart the indexer.',
      operationId: 'clearIndex',
    },
  })
  .get('/indexer/storage', () => { throw new Error('Not implemented') }, {
    response: { 200: IndexerModel.getIndexStorageSizesResponse200 },
    detail: {
      tags: ['indexSearch'],
      summary: 'Get index storage sizes (disk and S3).',
      operationId: 'getIndexStorageSizes',
    },
  })
  .get('/indexer/status', () => { throw new Error('Not implemented') }, {
    response: { 200: IndexerModel.getIndexerStatusResponse200 },
    detail: {
      tags: ['indexSearch'],
      summary: 'Get indexer status including liveness and storage sizes.',
      operationId: 'getIndexerStatus',
    },
  })
