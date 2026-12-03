import { Hono } from 'hono'
import { postGetTopicHandler } from '../routes'

export const getTopicHandler = new Hono().post(
  '/get_topic',
  postGetTopicHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
