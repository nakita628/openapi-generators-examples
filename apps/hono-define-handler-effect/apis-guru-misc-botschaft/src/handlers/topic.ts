import { Hono } from 'hono'
import { getTopicTopicNameHandler } from '../routes'

export const topicHandler = new Hono().get(
  '/topic/:topic_name',
  getTopicTopicNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
