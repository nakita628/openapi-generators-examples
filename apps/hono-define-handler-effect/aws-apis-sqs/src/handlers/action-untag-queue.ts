import { Hono } from 'hono'
import { postActionUntagQueueHandler } from '../routes'

export const actionUntagQueueHandler = new Hono().post(
  '/#Action=UntagQueue',
  postActionUntagQueueHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
