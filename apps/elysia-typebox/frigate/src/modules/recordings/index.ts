import { Elysia } from 'elysia'
import {
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { RecordingsModel } from './model'

export const recordings = new Elysia()
  .model({
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/:camera_name/recordings/:frame_time/snapshot.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      RecordingsModel.get_snapshot_from_recording__camera_name__recordings__frame_time__snapshot__format__getParams,
    query:
      RecordingsModel.get_snapshot_from_recording__camera_name__recordings__frame_time__snapshot__format__getQuery,
    response: {
      200: RecordingsModel.get_snapshot_from_recording__camera_name__recordings__frame_time__snapshot__format__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Get Snapshot From Recording',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId:
        'get_snapshot_from_recording__camera_name__recordings__frame_time__snapshot__format__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/recordings/storage', () => { throw new Error('Not implemented') }, {
    response: {
      200: RecordingsModel.get_recordings_storage_usage_recordings_storage_getResponse200,
    },
    detail: {
      tags: ['Recordings'],
      summary: 'Get Recordings Storage Usage',
      description: '**Access:** Admin role required.',
      operationId: 'get_recordings_storage_usage_recordings_storage_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/recordings/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecordingsModel.all_recordings_summary_recordings_summary_getQuery,
    response: {
      200: RecordingsModel.all_recordings_summary_recordings_summary_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Recordings'],
      summary: 'All Recordings Summary',
      description:
        '**Access:** Any authenticated user.\n\nReturns true/false by day indicating if recordings exist',
      operationId: 'all_recordings_summary_recordings_summary_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/:camera_name/recordings/summary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecordingsModel.recordings_summary__camera_name__recordings_summary_getParams,
    query: RecordingsModel.recordings_summary__camera_name__recordings_summary_getQuery,
    response: {
      200: RecordingsModel.recordings_summary__camera_name__recordings_summary_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Recordings'],
      summary: 'Recordings Summary',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns hourly summary for recordings of given camera',
      operationId: 'recordings_summary__camera_name__recordings_summary_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/:camera_name/recordings/coverage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecordingsModel.recordings_coverage__camera_name__recordings_coverage_getParams,
    query: RecordingsModel.recordings_coverage__camera_name__recordings_coverage_getQuery,
    response: {
      200: RecordingsModel.recordings_coverage__camera_name__recordings_coverage_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Recordings'],
      summary: 'Recordings Coverage',
      description:
        "**Access:** Authenticated user with access to the referenced camera.\n\nReturns merged recording coverage spans plus codec compatibility.\n\ncodecs_compatible is false only when more than one known video codec\nappears across the range's rows, the case where the merged vod route\ndegrades to a single-stream manifest.",
      operationId: 'recordings_coverage__camera_name__recordings_coverage_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/:camera_name/recordings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecordingsModel.recordings__camera_name__recordings_getParams,
    query: RecordingsModel.recordings__camera_name__recordings_getQuery,
    response: {
      200: RecordingsModel.recordings__camera_name__recordings_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Recordings'],
      summary: 'Recordings',
      description:
        "**Access:** Authenticated user with access to the referenced camera.\n\nReturn specific camera recordings between the given 'after'/'end' times. If not provided the last hour will be used",
      operationId: 'recordings__camera_name__recordings_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/recordings/unavailable', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecordingsModel.no_recordings_recordings_unavailable_getQuery,
    response: {
      200: RecordingsModel.no_recordings_recordings_unavailable_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Recordings'],
      summary: 'No Recordings',
      description: '**Access:** Any authenticated user.\n\nGet time ranges with no recordings.',
      operationId: 'no_recordings_recordings_unavailable_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .delete('/recordings/start/:start/end/:end', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecordingsModel.delete_recordings_recordings_start__start__end__end__deleteParams,
    query: RecordingsModel.delete_recordings_recordings_start__start__end__end__deleteQuery,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Recordings'],
      summary: 'Delete recordings',
      description:
        '**Access:** Admin role required.\n\nDeletes recordings within the specified time range.\n    Recordings can be filtered by cameras and kept based on motion, objects, or audio attributes.',
      operationId: 'delete_recordings_recordings_start__start__end__end__delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
