import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { VodModel } from './model'

export const vod = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/vod/:camera_name/start/:start_ts/end/:end_ts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VodModel.vod_ts_vod__camera_name__start__start_ts__end__end_ts__getParams,
    query: VodModel.vod_ts_vod__camera_name__start__start_ts__end__end_ts__getQuery,
    response: {
      200: VodModel.vod_ts_vod__camera_name__start__start_ts__end__end_ts__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Vod Ts',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified timestamp-range on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      operationId: 'vod_ts_vod__camera_name__start__start_ts__end__end_ts__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/vod/:camera_name/:stream/:hour/:camera_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: VodModel.vod_hour_no_timezone_vod__year_month___day___hour___camera_name__getParams,
    response: {
      200: VodModel.vod_hour_no_timezone_vod__year_month___day___hour___camera_name__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Vod Hour No Timezone',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified date-time on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      operationId: 'vod_hour_no_timezone_vod__year_month___day___hour___camera_name__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/vod/:camera_name/:stream/:hour/:camera_name/:tz_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: VodModel.vod_hour_vod__year_month___day___hour___camera_name___tz_name__getParams,
    response: {
      200: VodModel.vod_hour_vod__year_month___day___hour___camera_name___tz_name__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Vod Hour',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified date-time (with timezone) on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      operationId: 'vod_hour_vod__year_month___day___hour___camera_name___tz_name__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/vod/event/:event_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VodModel.vod_event_vod_event__event_id__getParams,
    query: VodModel.vod_event_vod_event__event_id__getQuery,
    response: {
      200: VodModel.vod_event_vod_event__event_id__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Vod Event',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified object. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      operationId: 'vod_event_vod_event__event_id__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/vod/clip/:camera_name/start/:start_ts/end/:end_ts', ({ params }) => { throw new Error('Not implemented') }, {
    params: VodModel.vod_clip_vod_clip__camera_name__start__start_ts__end__end_ts__getParams,
    response: {
      200: VodModel.vod_clip_vod_clip__camera_name__start__start_ts__end__end_ts__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Vod Clip',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for a timestamp range with HLS discontinuity enabled. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      operationId: 'vod_clip_vod_clip__camera_name__start__start_ts__end__end_ts__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/vod/:camera_name/:stream/start/:start_ts/end/:end_ts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      VodModel.vod_ts_stream_vod__camera_name___stream__start__start_ts__end__end_ts__getParams,
    query: VodModel.vod_ts_stream_vod__camera_name___stream__start__start_ts__end__end_ts__getQuery,
    response: {
      200: VodModel.vod_ts_stream_vod__camera_name___stream__start__start_ts__end__end_ts__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Vod Ts Stream',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist pinned to one stream type (main or sub) for the specified timestamp-range on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      operationId: 'vod_ts_stream_vod__camera_name___stream__start__start_ts__end__end_ts__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
