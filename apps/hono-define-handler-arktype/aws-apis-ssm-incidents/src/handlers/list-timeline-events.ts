import { Hono } from 'hono'
import { postListTimelineEventsHandler } from '../routes'

export const listTimelineEventsHandler = new Hono().post(
  '/listTimelineEvents',
  postListTimelineEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
