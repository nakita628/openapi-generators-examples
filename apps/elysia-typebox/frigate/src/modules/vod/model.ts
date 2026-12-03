import { t, type UnwrapSchema } from 'elysia'

export const VodModel = {
  vod_ts_vod__camera_name__start__start_ts__end__end_ts__getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    start_ts: t.Number({ title: 'Start Ts' }),
    end_ts: t.Number({ title: 'End Ts' }),
  }),
  vod_ts_vod__camera_name__start__start_ts__end__end_ts__getQuery: t.Object({
    force_discontinuity: t.Optional(t.Boolean({ title: 'Force Discontinuity', default: false })),
  }),
  vod_ts_vod__camera_name__start__start_ts__end__end_ts__getResponse200: t.Unknown(),
  vod_hour_no_timezone_vod__year_month___day___hour___camera_name__getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    stream: t.Integer({ maximum: 9007199254740991, title: 'Day' }),
    hour: t.Integer({ maximum: 9007199254740991, title: 'Hour' }),
  }),
  vod_hour_no_timezone_vod__year_month___day___hour___camera_name__getResponse200: t.Unknown(),
  vod_hour_vod__year_month___day___hour___camera_name___tz_name__getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    stream: t.Integer({ maximum: 9007199254740991, title: 'Day' }),
    hour: t.Integer({ maximum: 9007199254740991, title: 'Hour' }),
    tz_name: t.String({ title: 'Tz Name' }),
  }),
  vod_hour_vod__year_month___day___hour___camera_name___tz_name__getResponse200: t.Unknown(),
  vod_event_vod_event__event_id__getParams: t.Object({ event_id: t.String({ title: 'Event Id' }) }),
  vod_event_vod_event__event_id__getQuery: t.Object({
    padding: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        title: 'Padding',
        description: 'Padding to apply to the vod.',
        default: 0,
      }),
    ),
  }),
  vod_event_vod_event__event_id__getResponse200: t.Unknown(),
  vod_clip_vod_clip__camera_name__start__start_ts__end__end_ts__getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    start_ts: t.Number({ title: 'Start Ts' }),
    end_ts: t.Number({ title: 'End Ts' }),
  }),
  vod_clip_vod_clip__camera_name__start__start_ts__end__end_ts__getResponse200: t.Unknown(),
  vod_ts_stream_vod__camera_name___stream__start__start_ts__end__end_ts__getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    stream: t.UnionEnum(['main', 'sub'], {
      title: 'VodStreamPreference',
      description:
        'Stream pin for the path-segment VOD route.\n\nnginx-vod derives its mapping fetch URI from the playlist URL path\n(query params are dropped), so the preference must be a path segment.',
      default: undefined,
    }),
    start_ts: t.Number({ title: 'Start Ts' }),
    end_ts: t.Number({ title: 'End Ts' }),
  }),
  vod_ts_stream_vod__camera_name___stream__start__start_ts__end__end_ts__getQuery: t.Object({
    force_discontinuity: t.Optional(t.Boolean({ title: 'Force Discontinuity', default: false })),
  }),
  vod_ts_stream_vod__camera_name___stream__start__start_ts__end__end_ts__getResponse200:
    t.Unknown(),
} as const

export type VodModel = { [k in keyof typeof VodModel]: UnwrapSchema<(typeof VodModel)[k]> }
