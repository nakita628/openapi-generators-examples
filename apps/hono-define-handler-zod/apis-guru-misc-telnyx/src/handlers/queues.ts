import { Hono } from 'hono'
import {
  getQueuesQueueNameHandler,
  getQueuesQueueNameCallsHandler,
  getQueuesQueueNameCallsCallControlIdHandler,
} from '../routes'

export const queuesHandler = new Hono()
  .get(
    '/queues/:queue_name',
    getQueuesQueueNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queues/:queue_name/calls',
    getQueuesQueueNameCallsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queues/:queue_name/calls/:call_control_id',
    getQueuesQueueNameCallsCallControlIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
