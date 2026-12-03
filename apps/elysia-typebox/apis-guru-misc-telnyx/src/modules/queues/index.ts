import { Elysia, t } from 'elysia'
import { PaginationMetaSchema, QueueSchema, QueueCallSchema } from '../../components/schemas'
import { QueuesModel } from './model'

export const queues = new Elysia()
  .model({ PaginationMeta: PaginationMetaSchema, Queue: QueueSchema, QueueCall: QueueCallSchema })
  .get('/queues/:queue_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.retrieveCallQueueParams,
    response: { 200: QueuesModel.retrieveCallQueueResponse200, 404: t.Void() },
    detail: {
      tags: ['Queue Commands'],
      summary: 'Retrieve a call queue',
      description: 'Retrieve an existing call queue',
      operationId: 'retrieveCallQueue',
    },
  })
  .get('/queues/:queue_name/calls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.listQueueCallsParams,
    query: QueuesModel.listQueueCallsQuery,
    response: { 200: QueuesModel.listQueueCallsResponse200, 404: t.Void() },
    detail: {
      tags: ['Queue Commands'],
      summary: 'Retrieve calls from a queue',
      description: 'Retrieve the list of calls in an existing queue',
      operationId: 'listQueueCalls',
    },
  })
  .get('/queues/:queue_name/calls/:call_control_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.retrieveCallFromQueueParams,
    response: { 200: QueuesModel.retrieveCallFromQueueResponse200, 404: t.Void() },
    detail: {
      tags: ['Queue Commands'],
      summary: 'Retrieve a call from a queue',
      description: 'Retrieve an existing call from an existing queue',
      operationId: 'retrieveCallFromQueue',
    },
  })
