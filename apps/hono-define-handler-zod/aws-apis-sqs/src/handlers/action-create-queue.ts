import { Hono } from 'hono'
import { getActionCreateQueueHandler, postActionCreateQueueHandler } from '../routes'

export const actionCreateQueueHandler = new Hono()
  .get(
    '/#Action=CreateQueue',
    getActionCreateQueueHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateQueue',
    postActionCreateQueueHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
