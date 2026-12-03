import { Hono } from 'hono'
import { postDeleteTimelineEventHandler } from '../routes'

export const deleteTimelineEventHandler = new Hono().post(
  '/deleteTimelineEvent',
  postDeleteTimelineEventHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
