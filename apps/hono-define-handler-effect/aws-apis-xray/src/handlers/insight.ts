import { Hono } from 'hono'
import { postInsightHandler } from '../routes'

export const insightHandler = new Hono().post(
  '/Insight',
  postInsightHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
