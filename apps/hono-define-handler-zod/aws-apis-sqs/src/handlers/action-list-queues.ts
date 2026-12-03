import { Hono } from 'hono'
import { getActionListQueuesHandler, postActionListQueuesHandler } from '../routes'

export const actionListQueuesHandler = new Hono()
  .get(
    '/#Action=ListQueues',
    getActionListQueuesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListQueues',
    postActionListQueuesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
