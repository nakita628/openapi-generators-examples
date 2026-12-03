import { Hono } from 'hono'
import { postActionPurgeQueueHandler } from '../routes'

export const actionPurgeQueueHandler = new Hono().post(
  '/#Action=PurgeQueue',
  postActionPurgeQueueHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
