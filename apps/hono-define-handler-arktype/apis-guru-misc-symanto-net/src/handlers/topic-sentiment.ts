import { Hono } from 'hono'
import { postTopicSentimentHandler } from '../routes'

export const topicSentimentHandler = new Hono().post(
  '/topic-sentiment',
  postTopicSentimentHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
