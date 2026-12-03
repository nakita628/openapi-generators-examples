import { Hono } from 'hono'
import { postQueuesPlayMediaHandler, postQueuesUpdateActivityHandler } from '../routes'

export const queuesHandler = new Hono()
  .post(
    '/queues/playMedia',
    postQueuesPlayMediaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queues/updateActivity',
    postQueuesUpdateActivityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
