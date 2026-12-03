import { Hono } from 'hono'
import {
  getQueuesHandler,
  getQueuesNameHandler,
  putQueuesNameHandler,
  getQueuesNameJobsHandler,
  deleteQueuesNameJobsHandler,
} from '../routes'

export const queuesHandler = new Hono()
  .get(
    '/queues',
    getQueuesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queues/:name',
    getQueuesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/queues/:name',
    putQueuesNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queues/:name/jobs',
    getQueuesNameJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/queues/:name/jobs',
    deleteQueuesNameJobsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
