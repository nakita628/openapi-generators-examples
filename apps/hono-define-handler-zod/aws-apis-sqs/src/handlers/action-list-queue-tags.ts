import { Hono } from 'hono'
import { postActionListQueueTagsHandler } from '../routes'

export const actionListQueueTagsHandler = new Hono().post(
  '/#Action=ListQueueTags',
  postActionListQueueTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
