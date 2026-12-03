import { Hono } from 'hono'
import {
  getQueuesHandler,
  postQueuesHandler,
  deleteQueuesQueueNameHandler,
  getQueuesQueueNameConfigHandler,
  putQueuesQueueNameConfigHandler,
  getQueuesQueueNameDataQueueMessageIdHandler,
  getQueuesQueueNameMessagesHandler,
  postQueuesQueueNameMessagesHandler,
  deleteQueuesQueueNameMessagesQueueMessageIdHandler,
} from '../routes'

export const queuesHandler = new Hono()
  .get(
    '/queues',
    getQueuesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queues',
    postQueuesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/queues/:queueName',
    deleteQueuesQueueNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queues/:queueName/config',
    getQueuesQueueNameConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/queues/:queueName/config',
    putQueuesQueueNameConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queues/:queueName/data/:queueMessageId',
    getQueuesQueueNameDataQueueMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queues/:queueName/messages',
    getQueuesQueueNameMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queues/:queueName/messages',
    postQueuesQueueNameMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/queues/:queueName/messages/:queueMessageId',
    deleteQueuesQueueNameMessagesQueueMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
