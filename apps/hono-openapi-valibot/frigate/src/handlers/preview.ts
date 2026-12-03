import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema, PreviewModelSchema } from '../components'

export const previewHandler = new Hono()
  .get(
    '/preview/:camera_name/start/:start_ts/end/:end_ts',
    describeRoute({
      tags: ['Preview'],
      summary: 'Get preview clips for time range',
      description:
        "**Access:** Any authenticated user.\n\nGets all preview clips for a specified camera and time range.\n    Returns a list of preview video clips that overlap with the requested time period,\n    ordered by start time. Use camera_name='all' to get previews from all cameras.\n    Returns an error if no previews are found.",
      operationId: 'preview_ts_preview__camera_name__start__start_ts__end__end_ts__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(v.array(PreviewModelSchema)) } },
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
      v.object({
        camera_name: v.string(),
        start_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:year_month/:day/:hour/:camera_name/:tz_name',
    describeRoute({
      tags: ['Preview'],
      summary: 'Get preview clips for specific hour',
      description:
        "**Access:** Any authenticated user.\n\nGets all preview clips for a specific hour in a given timezone.\n    Converts the provided date/time from the specified timezone to UTC and retrieves\n    all preview clips for that hour. Use camera_name='all' to get previews from all cameras.\n    The tz_name should be a timezone like 'America/New_York' (use commas instead of slashes).",
      operationId: 'preview_hour_preview__year_month___day___hour___camera_name___tz_name__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(v.array(PreviewModelSchema)) } },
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
      v.object({
        year_month: v.string(),
        day: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        hour: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        camera_name: v.string(),
        tz_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:camera_name/start/:start_ts/end/:end_ts/frames',
    describeRoute({
      tags: ['Preview'],
      summary: 'Get cached preview frame filenames',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGets a list of cached preview frame filenames for a specific camera and time range.\n    Returns an array of filenames for preview frames that fall within the specified time period,\n    sorted in chronological order. These are individual frame images cached for quick preview display.',
      operationId:
        'get_preview_frames_from_cache_preview__camera_name__start__start_ts__end__end_ts__frames_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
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
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:file_name/thumbnail.webp',
    describeRoute({
      tags: ['Media'],
      summary: 'Preview Thumbnail',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGet a thumbnail from the cached preview frames.',
      operationId: 'preview_thumbnail_preview__file_name__thumbnail_webp_get',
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
    validator('param', v.object({ file_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:file_name/thumbnail.jpg',
    describeRoute({
      tags: ['Media'],
      summary: 'Preview Thumbnail',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGet a thumbnail from the cached preview frames.',
      operationId: 'preview_thumbnail_preview__file_name__thumbnail_jpg_get',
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
    validator('param', v.object({ file_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
