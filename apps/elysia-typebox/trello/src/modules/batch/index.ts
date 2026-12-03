import { Elysia, t } from 'elysia'
import { BatchModel } from './model'

export const batch = new Elysia().get('/batch', ({ query }) => { throw new Error('Not implemented') }, {
  query: BatchModel.getBatchQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'Batch Requests',
    description: 'Make up to 10 GET requests in a single, batched API call.',
    operationId: 'get-batch',
    security: [{ OAuth2: [] }],
  },
})
