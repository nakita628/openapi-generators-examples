import { Elysia, t } from 'elysia'
import { BatchSchema, ErrorSchema, HrefSchema } from '../../components/schemas'
import { BatchesModel } from './model'

export const batches = new Elysia()
  .model({ Batch: BatchSchema, Error: ErrorSchema, Href: HrefSchema })
  .get('/batches/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BatchesModel.findBatchByIdParams,
    query: BatchesModel.findBatchByIdQuery,
    response: { 200: 'Batch', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Batches'],
      summary: 'Retrieve a Batch',
      description: 'Returns a Batch',
      operationId: 'findBatchById',
    },
  })
  .delete('/batches/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BatchesModel.deleteBatchParams,
    query: BatchesModel.deleteBatchQuery,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Batches'],
      summary: 'Delete the Batch',
      description: 'Deletes the Batch.',
      operationId: 'deleteBatch',
    },
  })
