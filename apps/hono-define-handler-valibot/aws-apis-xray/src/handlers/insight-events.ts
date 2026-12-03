import { Hono } from 'hono'
import { postInsightEventsHandler } from '../routes'

export const insightEventsHandler = new Hono().post(
  '/InsightEvents',
  postInsightEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
