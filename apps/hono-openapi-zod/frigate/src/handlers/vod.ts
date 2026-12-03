import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema, VodStreamPreferenceSchema } from '../components'

export const vodHandler = new Hono()
  .get(
    '/vod/:camera_name/start/:start_ts/end/:end_ts',
    describeRoute({
      tags: ['Media'],
      summary: 'Vod Ts',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified timestamp-range on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      operationId: 'vod_ts_vod__camera_name__start__start_ts__end__end_ts__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ force_discontinuity: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vod/:year_month/:day/:hour/:camera_name',
    describeRoute({
      tags: ['Media'],
      summary: 'Vod Hour No Timezone',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified date-time on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      operationId: 'vod_hour_no_timezone_vod__year_month___day___hour___camera_name__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      z.object({
        year_month: z.string(),
        day: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        hour: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vod/:year_month/:day/:hour/:camera_name/:tz_name',
    describeRoute({
      tags: ['Media'],
      summary: 'Vod Hour',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified date-time (with timezone) on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      operationId: 'vod_hour_vod__year_month___day___hour___camera_name___tz_name__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      z.object({
        year_month: z.string(),
        day: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        hour: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        tz_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vod/event/:event_id',
    describeRoute({
      tags: ['Media'],
      summary: 'Vod Event',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified object. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      operationId: 'vod_event_vod_event__event_id__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator('param', z.object({ event_id: z.string() })),
    validator(
      'query',
      z.object({
        padding: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({ description: 'Padding to apply to the vod.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vod/clip/:camera_name/start/:start_ts/end/:end_ts',
    describeRoute({
      tags: ['Media'],
      summary: 'Vod Clip',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for a timestamp range with HLS discontinuity enabled. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      operationId: 'vod_clip_vod_clip__camera_name__start__start_ts__end__end_ts__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vod/:camera_name/:stream/start/:start_ts/end/:end_ts',
    describeRoute({
      tags: ['Media'],
      summary: 'Vod Ts Stream',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist pinned to one stream type (main or sub) for the specified timestamp-range on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
      operationId: 'vod_ts_stream_vod__camera_name___stream__start__start_ts__end__end_ts__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        stream: VodStreamPreferenceSchema,
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ force_discontinuity: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
