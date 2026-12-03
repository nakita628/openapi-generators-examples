import { Elysia, t } from 'elysia'
import { ApiResponseSchema, QueueSchema, QueueMessageSchema } from '../../components/schemas'
import { QueuesModel } from './model'

export const queues = new Elysia()
  .model({ ApiResponse: ApiResponseSchema, Queue: QueueSchema, QueueMessage: QueueMessageSchema })
  .get('/queues', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['queues'],
      summary: 'Get list of all Queues.',
      operationId: 'getListOfQueues',
    },
  })
  .post('/queues', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiResponse', 400: t.Void() },
    detail: { tags: ['queues'], summary: 'Create new queue.', operationId: 'createQueue' },
  })
  .delete('/queues/:queueName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.deleteQueueParams,
    query: QueuesModel.deleteQueueQuery,
    response: { 200: 'ApiResponse', 400: t.Void() },
    detail: { tags: ['queues'], summary: 'Delete Queue.', operationId: 'deleteQueue' },
  })
  .get('/queues/:queueName/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.getQueueConfigParams,
    response: { 200: 'ApiResponse', 400: t.Void() },
    detail: { tags: ['queues'], summary: 'Get Queue config.', operationId: 'getQueueConfig' },
  })
  .put('/queues/:queueName/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.updateQueueConfigParams,
    response: { 200: 'ApiResponse', 400: t.Void() },
    detail: {
      tags: ['queues'],
      summary: 'Update Queue configuration.',
      operationId: 'updateQueueConfig',
    },
  })
  .get('/queues/:queueName/data/:queueMessageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.getMessageDataParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['queues'],
      summary: 'Get data associated with a Queue Message.',
      operationId: 'getMessageData',
    },
  })
  .get('/queues/:queueName/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.getNextMessagesParams,
    query: QueuesModel.getNextMessagesQuery,
    response: { 200: 'ApiResponse', 400: t.Void() },
    detail: {
      tags: ['queues'],
      summary: 'Get next Queue Messages from a Queue',
      operationId: 'getNextMessages',
    },
  })
  .post('/queues/:queueName/messages', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.sendMessageBinaryParams,
    query: QueuesModel.sendMessageBinaryQuery,
    body: QueuesModel.sendMessageBinaryBody,
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['queues'],
      summary: 'Send Queue Message with a binary data (blob) payload.',
      operationId: 'sendMessageBinary',
    },
  })
  .delete('/queues/:queueName/messages/:queueMessageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.ackMessageParams,
    response: { 200: 'ApiResponse', 400: t.Void() },
    detail: {
      tags: ['queues'],
      summary: 'Acknowledge that Queue Message has been processed.',
      operationId: 'ackMessage',
    },
  })
