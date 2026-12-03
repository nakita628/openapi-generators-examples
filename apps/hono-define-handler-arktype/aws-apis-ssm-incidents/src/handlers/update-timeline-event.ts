import { Hono } from 'hono'
import { postUpdateTimelineEventHandler } from '../routes'

export const updateTimelineEventHandler = new Hono().post(
  '/updateTimelineEvent',
  postUpdateTimelineEventHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
