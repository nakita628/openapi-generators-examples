import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  RawStatisticsListLiveStreamAnalyticsResponseSchema,
  RawStatisticsListPlayerSessionEventsResponseSchema,
  RawStatisticsListSessionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsLiveStreamsLiveStreamId: t.procedure
    .input(
      type({
        liveStreamId: 'string',
        'period?': 'string',
        'currentPage?': 'number.integer',
        'pageSize?': 'number.integer',
      }),
    )
    .output(RawStatisticsListLiveStreamAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsSessionsSessionIdEvents: t.procedure
    .input(
      type({
        sessionId: 'string',
        'currentPage?': 'number.integer',
        'pageSize?': 'number.integer',
      }),
    )
    .output(RawStatisticsListPlayerSessionEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsVideosVideoId: t.procedure
    .input(
      type({
        videoId: 'string',
        'period?': 'string',
        'metadata?': 'string[]',
        'currentPage?': 'number.integer',
        'pageSize?': 'number.integer',
      }),
    )
    .output(RawStatisticsListSessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
