import { Elysia } from 'elysia'
import { BatchModel } from './model'

export const batch = new Elysia().post('/batch', ({ body }) => { throw new Error('Not implemented') }, {
  body: BatchModel.batchBody,
  response: {
    200: BatchModel.batchResponse200,
    400: BatchModel.batchResponse400,
    default: BatchModel.batchResponsedefault,
  },
  detail: { tags: ['Batch'], operationId: 'batch' },
})
