import { Hono } from 'hono'
import { postCreateTimelineEventHandler } from '../routes'

export const createTimelineEventHandler = new Hono().post(
  '/createTimelineEvent',
  postCreateTimelineEventHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
