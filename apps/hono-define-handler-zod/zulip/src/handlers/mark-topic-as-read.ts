import { Hono } from 'hono'
import { postMarkTopicAsReadHandler } from '../routes'

export const markTopicAsReadHandler = new Hono().post(
  '/mark_topic_as_read',
  postMarkTopicAsReadHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
