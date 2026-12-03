import { Hono } from 'hono'
import { postSentimentHandler } from '../routes'

export const sentimentHandler = new Hono().post(
  '/sentiment',
  postSentimentHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
