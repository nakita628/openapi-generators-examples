import { Elysia } from 'elysia'
import {
  LiveStreamSessionSchema,
  LiveStreamSessionClientSchema,
  LiveStreamSessionDeviceSchema,
  LiveStreamSessionLocationSchema,
  LiveStreamSessionReferrerSchema,
  LiveStreamSessionSessionSchema,
  NotFoundSchema,
  PaginationSchema,
  PaginationLinkSchema,
  PlayerSessionEventSchema,
  RawStatisticsListLiveStreamAnalyticsResponseSchema,
  RawStatisticsListPlayerSessionEventsResponseSchema,
  RawStatisticsListSessionsResponseSchema,
  VideoSessionSchema,
  VideoSessionClientSchema,
  VideoSessionDeviceSchema,
  VideoSessionLocationSchema,
  VideoSessionOsSchema,
  VideoSessionReferrerSchema,
  VideoSessionSessionSchema,
} from '../../components/schemas'
import { AnalyticsModel } from './model'

export const analytics = new Elysia()
  .model({
    LiveStreamSession: LiveStreamSessionSchema,
    LiveStreamSessionClient: LiveStreamSessionClientSchema,
    LiveStreamSessionDevice: LiveStreamSessionDeviceSchema,
    LiveStreamSessionLocation: LiveStreamSessionLocationSchema,
    LiveStreamSessionReferrer: LiveStreamSessionReferrerSchema,
    LiveStreamSessionSession: LiveStreamSessionSessionSchema,
    NotFound: NotFoundSchema,
    Pagination: PaginationSchema,
    PaginationLink: PaginationLinkSchema,
    PlayerSessionEvent: PlayerSessionEventSchema,
    RawStatisticsListLiveStreamAnalyticsResponse:
      RawStatisticsListLiveStreamAnalyticsResponseSchema,
    RawStatisticsListPlayerSessionEventsResponse:
      RawStatisticsListPlayerSessionEventsResponseSchema,
    RawStatisticsListSessionsResponse: RawStatisticsListSessionsResponseSchema,
    VideoSession: VideoSessionSchema,
    VideoSessionClient: VideoSessionClientSchema,
    VideoSessionDevice: VideoSessionDeviceSchema,
    VideoSessionLocation: VideoSessionLocationSchema,
    VideoSessionOs: VideoSessionOsSchema,
    VideoSessionReferrer: VideoSessionReferrerSchema,
    VideoSessionSession: VideoSessionSessionSchema,
  })
  .get('/analytics/live-streams/:liveStreamId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.GETAnalyticsLiveStreamsLiveStreamIdParams,
    query: AnalyticsModel.GETAnalyticsLiveStreamsLiveStreamIdQuery,
    response: { 200: 'RawStatisticsListLiveStreamAnalyticsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Analytics'],
      summary: 'List live stream player sessions',
      operationId: 'GET_analytics-live-streams-liveStreamId',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/analytics/sessions/:sessionId/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.GETAnalyticsSessionsSessionIdEventsParams,
    query: AnalyticsModel.GETAnalyticsSessionsSessionIdEventsQuery,
    response: { 200: 'RawStatisticsListPlayerSessionEventsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Analytics'],
      summary: 'List player session events',
      description: "Useful to track and measure video's engagement.",
      operationId: 'GET_analytics-sessions-sessionId-events',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/analytics/videos/:videoId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.GETAnalyticsVideosVideoIdParams,
    query: AnalyticsModel.GETAnalyticsVideosVideoIdQuery,
    response: { 200: 'RawStatisticsListSessionsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Analytics'],
      summary: 'List video player sessions',
      description:
        'Retrieve all available user sessions for a specific video. Tutorials that use the [analytics endpoint](https://api.video/blog/endpoints/analytics).',
      operationId: 'GET_analytics-videos-videoId',
      security: [{ bearerAuth: [] }],
    },
  })
