import { Hono } from 'hono'
import { patchLiveMeetingsMeetingIdEventsHandler } from '../routes'

export const liveMeetingsHandler = new Hono().patch(
  '/live_meetings/:meetingId/events',
  patchLiveMeetingsMeetingIdEventsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
)
