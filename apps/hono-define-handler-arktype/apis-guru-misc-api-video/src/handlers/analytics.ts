import { Hono } from 'hono'
import {
  getAnalyticsLiveStreamsLiveStreamIdHandler,
  getAnalyticsSessionsSessionIdEventsHandler,
  getAnalyticsVideosVideoIdHandler,
} from '../routes'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/live-streams/:liveStreamId',
    getAnalyticsLiveStreamsLiveStreamIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/sessions/:sessionId/events',
    getAnalyticsSessionsSessionIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/videos/:videoId',
    getAnalyticsVideosVideoIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
