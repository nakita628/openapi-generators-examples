import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  PreviewModelSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { PreviewModel } from './model'

export const preview = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    PreviewModel: PreviewModelSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/preview/:camera_name/start/:start_ts/end/:end_ts', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreviewModel.preview_ts_preview__camera_name__start__start_ts__end__end_ts__getParams,
    response: {
      200: PreviewModel.preview_ts_preview__camera_name__start__start_ts__end__end_ts__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Preview'],
      summary: 'Get preview clips for time range',
      description:
        "**Access:** Any authenticated user.\n\nGets all preview clips for a specified camera and time range.\n    Returns a list of preview video clips that overlap with the requested time period,\n    ordered by start time. Use camera_name='all' to get previews from all cameras.\n    Returns an error if no previews are found.",
      operationId: 'preview_ts_preview__camera_name__start__start_ts__end__end_ts__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/preview/:camera_name/:day/:hour/:camera_name/:tz_name', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      PreviewModel.preview_hour_preview__year_month___day___hour___camera_name___tz_name__getParams,
    response: {
      200: PreviewModel.preview_hour_preview__year_month___day___hour___camera_name___tz_name__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Preview'],
      summary: 'Get preview clips for specific hour',
      description:
        "**Access:** Any authenticated user.\n\nGets all preview clips for a specific hour in a given timezone.\n    Converts the provided date/time from the specified timezone to UTC and retrieves\n    all preview clips for that hour. Use camera_name='all' to get previews from all cameras.\n    The tz_name should be a timezone like 'America/New_York' (use commas instead of slashes).",
      operationId: 'preview_hour_preview__year_month___day___hour___camera_name___tz_name__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/preview/:camera_name/start/:start_ts/end/:end_ts/frames', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      PreviewModel.get_preview_frames_from_cache_preview__camera_name__start__start_ts__end__end_ts__frames_getParams,
    response: {
      200: PreviewModel.get_preview_frames_from_cache_preview__camera_name__start__start_ts__end__end_ts__frames_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Preview'],
      summary: 'Get cached preview frame filenames',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGets a list of cached preview frame filenames for a specific camera and time range.\n    Returns an array of filenames for preview frames that fall within the specified time period,\n    sorted in chronological order. These are individual frame images cached for quick preview display.',
      operationId:
        'get_preview_frames_from_cache_preview__camera_name__start__start_ts__end__end_ts__frames_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/preview/:camera_name/thumbnail.webp', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreviewModel.preview_thumbnail_preview__file_name__thumbnail_webp_getParams,
    response: {
      200: PreviewModel.preview_thumbnail_preview__file_name__thumbnail_webp_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Preview Thumbnail',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGet a thumbnail from the cached preview frames.',
      operationId: 'preview_thumbnail_preview__file_name__thumbnail_webp_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/preview/:camera_name/thumbnail.jpg', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreviewModel.preview_thumbnail_preview__file_name__thumbnail_jpg_getParams,
    response: {
      200: PreviewModel.preview_thumbnail_preview__file_name__thumbnail_jpg_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Preview Thumbnail',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGet a thumbnail from the cached preview frames.',
      operationId: 'preview_thumbnail_preview__file_name__thumbnail_jpg_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
