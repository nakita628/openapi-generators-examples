import { t, type UnwrapSchema } from 'elysia'

export const AnalyticsModel = {
  GETAnalyticsLiveStreamsLiveStreamIdParams: t.Object({ liveStreamId: t.String() }),
  GETAnalyticsLiveStreamsLiveStreamIdQuery: t.Object({
    period: t.Optional(t.String()),
    currentPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 25 })),
  }),
  GETAnalyticsSessionsSessionIdEventsParams: t.Object({ sessionId: t.String() }),
  GETAnalyticsSessionsSessionIdEventsQuery: t.Object({
    currentPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 25 })),
  }),
  GETAnalyticsVideosVideoIdParams: t.Object({ videoId: t.String() }),
  GETAnalyticsVideosVideoIdQuery: t.Object({
    period: t.Optional(t.String()),
    metadata: t.Optional(t.Array(t.String())),
    currentPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 25 })),
  }),
} as const

export type AnalyticsModel = {
  [k in keyof typeof AnalyticsModel]: UnwrapSchema<(typeof AnalyticsModel)[k]>
}
