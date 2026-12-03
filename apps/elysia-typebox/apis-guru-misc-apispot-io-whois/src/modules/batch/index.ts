import { Elysia, t } from 'elysia'
import { ArrayOfBatchSchema, BatchSchema } from '../../components/schemas'
import { BatchModel } from './model'

export const batch = new Elysia()
  .model({ ArrayOfBatch: ArrayOfBatchSchema, Batch: BatchSchema })
  .get('/batch', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ArrayOfBatch' },
    detail: { tags: [], description: 'Get your batches', operationId: 'getBatches' },
  })
  .post('/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: BatchModel.createBatchBody,
    response: { 200: 'Batch' },
    detail: {
      tags: [],
      description:
        'Create batch. Batch is then being processed until all provided items have been completed. At any time it can be `get` to provide current status with results optionally.',
      operationId: 'createBatch',
    },
  })
  .get('/batch/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BatchModel.getBatchParams,
    response: { 200: 'Batch' },
    detail: { tags: [], description: 'Get batch', operationId: 'getBatch' },
  })
  .delete('/batch/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BatchModel.deleteBatchParams,
    response: { 200: t.Void() },
    detail: { tags: [], description: 'Delete batch', operationId: 'deleteBatch' },
  })
